/**
 * STREAMIX — Cloudflare Worker proxy para a API v3 do TMDB.
 * A chave TMDB_API_KEY deve ser cadastrada como Secret no Cloudflare.
 * Nunca coloque a chave no frontend, no wrangler.toml ou no GitHub.
 */

const ALLOWED_ORIGINS = new Set([
  "https://llandev.github.io",
  "http://127.0.0.1:2222",
  "http://localhost:2222",
  "http://127.0.0.1:5500",
  "http://localhost:5500"
]);

const TMDB_API_ORIGIN = "https://api.themoviedb.org";
const CACHE_TTL_SECONDS = 600;

function jsonResponse(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...extraHeaders
    }
  });
}

function applyCors(request, response) {
  const origin = request.headers.get("Origin");
  const headers = new Headers(response.headers);
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    headers.set("Access-Control-Allow-Origin", origin);
    headers.set("Access-Control-Allow-Methods", "GET, OPTIONS");
    headers.set("Access-Control-Allow-Headers", "Accept, Content-Type");
    headers.set("Access-Control-Max-Age", "86400");
  }
  headers.append("Vary", "Origin");
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers
  });
}

function getAllowedRoute(pathname) {
  const path = pathname.replace(/\/+$/, "");
  if (path === "/api/health") return { kind: "health", tmdbPath: null };
  if (path === "/api/trending/all/week") return { kind: "trending", tmdbPath: "/3/trending/all/week" };
  if (path === "/api/search/multi") return { kind: "search", tmdbPath: "/3/search/multi" };
  if (path === "/api/genre/movie/list") return { kind: "genres", tmdbPath: "/3/genre/movie/list" };
  if (path === "/api/genre/tv/list") return { kind: "genres", tmdbPath: "/3/genre/tv/list" };

  const detailMatch = path.match(/^\/api\/(movie|tv)\/(\d{1,10})$/);
  if (detailMatch) {
    return {
      kind: "details",
      mediaType: detailMatch[1],
      tmdbPath: `/3/${detailMatch[1]}/${detailMatch[2]}`
    };
  }
  return null;
}

function buildTMDBQuery(route, incomingParams, apiKey) {
  const params = new URLSearchParams({
    api_key: apiKey,
    language: "pt-BR",
    include_adult: "false"
  });

  if (route.kind === "search") {
    const query = (incomingParams.get("query") || "").trim();
    if (query.length < 2 || query.length > 100) {
      throw new Error("Digite uma busca entre 2 e 100 caracteres.");
    }
    params.set("query", query);
  }

  const page = incomingParams.get("page");
  if (page !== null) {
    if (!/^\d{1,3}$/.test(page) || Number(page) < 1 || Number(page) > 500) {
      throw new Error("Número de página inválido.");
    }
    params.set("page", page);
  }

  if (route.kind === "details") {
    const expectedAppend = route.mediaType === "movie"
      ? "videos,release_dates"
      : "videos,content_ratings";
    const requestedAppend = incomingParams.get("append_to_response");
    if (requestedAppend && requestedAppend !== expectedAppend) {
      throw new Error("Solicitação de detalhes inválida.");
    }
    params.set("append_to_response", expectedAppend);
  }

  return params;
}

function cacheKeyFor(path, params) {
  const cacheUrl = new URL(path, "https://streamix-tmdb-cache.invalid");
  const safeParams = new URLSearchParams(params);
  safeParams.delete("api_key");
  cacheUrl.search = safeParams.toString();
  return new Request(cacheUrl.toString(), { method: "GET" });
}

async function handleRequest(request, env, ctx) {
  const url = new URL(request.url);
  const origin = request.headers.get("Origin");

  if (origin && !ALLOWED_ORIGINS.has(origin)) {
    return jsonResponse({ error: "Origem não autorizada para este serviço." }, 403);
  }

  if (request.method === "OPTIONS") {
    if (origin && !ALLOWED_ORIGINS.has(origin)) {
      return jsonResponse({ error: "Origem não autorizada." }, 403);
    }
    return applyCors(request, new Response(null, { status: 204 }));
  }

  if (request.method !== "GET") {
    return applyCors(request, jsonResponse({ error: "Método não permitido." }, 405, { Allow: "GET, OPTIONS" }));
  }

  const route = getAllowedRoute(url.pathname);
  if (!route) {
    return applyCors(request, jsonResponse({ error: "Rota não encontrada." }, 404));
  }

  if (route.kind === "health") {
    return applyCors(request, jsonResponse({
      ok: true,
      configured: Boolean(env.TMDB_API_KEY),
      service: "STREAMIX TMDB Proxy"
    }));
  }

  const apiKey = String(env.TMDB_API_KEY || "").trim();
  if (!apiKey) {
    return applyCors(request, jsonResponse({
      error: "A chave TMDB ainda não foi cadastrada como Secret no Cloudflare Worker."
    }, 503));
  }

  let params;
  try {
    params = buildTMDBQuery(route, url.searchParams, apiKey);
  } catch (error) {
    return applyCors(request, jsonResponse({ error: error.message }, 400));
  }

  const cacheKey = cacheKeyFor(route.tmdbPath, params);
  const cache = globalThis.caches?.default;
  if (cache) {
    const cached = await cache.match(cacheKey);
    if (cached) return applyCors(request, cached);
  }

  const upstreamUrl = new URL(`${TMDB_API_ORIGIN}${route.tmdbPath}`);
  upstreamUrl.search = params.toString();

  try {
    const upstream = await fetch(upstreamUrl.toString(), {
      headers: { Accept: "application/json" }
    });
    const rawBody = await upstream.text();
    let data;
    try {
      data = JSON.parse(rawBody);
    } catch {
      data = { error: "Resposta inválida recebida do TMDB." };
    }

    if (!upstream.ok) {
      const status = upstream.status === 429 ? 429 : (upstream.status >= 400 && upstream.status < 500 ? upstream.status : 502);
      return applyCors(request, jsonResponse({
        error: data.status_message || data.error || "O TMDB não conseguiu concluir a solicitação."
      }, status));
    }

    const response = jsonResponse(data, 200, {
      "Cache-Control": `public, max-age=60, s-maxage=${CACHE_TTL_SECONDS}`
    });
    if (cache && ctx?.waitUntil) {
      ctx.waitUntil(cache.put(cacheKey, response.clone()));
    }
    return applyCors(request, response);
  } catch (error) {
    return applyCors(request, jsonResponse({
      error: "Não foi possível alcançar o serviço TMDB. Tente novamente."
    }, 502));
  }
}

export default {
  async fetch(request, env, ctx) {
    return handleRequest(request, env, ctx);
  }
};
