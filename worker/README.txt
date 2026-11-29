BACKEND STREAMIX — CLOUDFLARE WORKER

Arquivo para colar no editor Cloudflare: src/index.js
Nome sugerido do Worker: streamix-tmdb-api
Secret obrigatório: TMDB_API_KEY

O valor TMDB_API_KEY deve ser a API Key (v3 auth) do TMDB e deve ser salvo como tipo Secret no painel Cloudflare em Settings > Variables and Secrets. Nunca salve esse valor em wrangler.toml, arquivo .js, GitHub ou README.

O Worker só implementa endpoints de leitura do TMDB usados pelo site. As origens de navegador permitidas estão no início do src/index.js. A origem padrão prevista para o GitHub Pages do projeto é https://llandev.github.io.

Para publicar pelo terminal futuramente, o projeto também inclui wrangler.toml e package.json. Para o primeiro deploy, o caminho mais simples é o editor do painel Cloudflare descrito no README principal.
