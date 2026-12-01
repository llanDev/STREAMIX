STREAMIX — FASE 12: TRAILERS INTEGRADOS E SELEÇÃO DE PERFIS

VERSÃO DE REFERÊNCIA
- Estado auditado em 2026-12-01; marco atual: Fase 12 (o projeto não declara versão semântica).
- O frontend usa HTML, CSS, JavaScript e catálogo JSON local.
- Favoritos, histórico de reprodução e perfil ativo ficam no localStorage do navegador, separados por perfil.
- A seleção de perfis usa uma grade responsiva com avatares arredondados ou circulares; criar, editar, remover e trocar perfis continua sendo local. Não há autenticação de contas nem sincronização entre dispositivos.
- A TV própria STREAMIX mantém canais, favoritos e EPG independentes da integração externa com a Pluto TV.
- A integração online usa a URL pública do Worker; a chave TMDB deve permanecer como Secret no Cloudflare.
- O manifesto `data/vod-catalog.json` separa metadados de fontes completas autorizadas. Um título só fica disponível após validação explícita.
- O player demonstrativo e seus arquivos foram removidos. A cópia local MP4 1080p de Big Buck Bunny foi validada no player STREAMIX; o usuário confirmou manualmente áudio audível no Google Chrome. Ela permanece no workspace local, mas não é incluída no pacote GitHub preparado.
- O pacote GitHub da Fase 12 mantém no manifesto a referência de Big Buck Bunny, licença CC BY 3.0 e atribuição da Blender Foundation, mas marca a fonte como indisponível no pacote porque o MP4 grande foi excluído. A disponibilidade local do workspace permanece inalterada.

INTEGRAÇÃO TMDB (FASE 6)
- O catálogo local continua funcionando sem o backend.
- A pesquisa online, a lista de tendências, os gêneros e os detalhes/trailers continuam usando a API do TMDB.
- O navegador NÃO recebe a chave TMDB. Ele chama um Cloudflare Worker, que guarda a chave como Secret e faz as chamadas ao TMDB.
- Os favoritos, os filtros e os pôsteres locais foram preservados. A fonte e os créditos de Big Buck Bunny ficam separados no manifesto VOD; sua reprodução integral está liberada após validação.

ESTRUTURA
index.html
README.txt
.gitignore
css/global.css
data/catalog.json
data/vod-catalog.json
data/live-channels.json
js/app.js
js/config.js                 (somente URL pública do Worker; nunca a chave)
assets/                      (pôsteres, recursos visuais e candidato VOD licenciado em assets/vod/)
worker/src/index.js           (backend Cloudflare Worker)
worker/wrangler.toml
worker/package.json

IMPORTANTE SOBRE A CONTA CLOUDFLARE
A Política de Privacidade atual da Cloudflare informa que seus sites e serviços não são destinados a pessoas menores de 18 anos. Se o desenvolvedor for menor de idade, não crie nem opere uma conta Cloudflare contrariando os requisitos do serviço. Pause a implantação do backend até que um adulto responsável revise os termos e decida, por conta própria, se será o titular e operador do serviço. Não informe idade falsa nem compartilhe senhas. Política: https://www.cloudflare.com/privacypolicy/

PARTE A — PUBLICAR O BACKEND (SOMENTE PELO TITULAR ELEGÍVEL DA CONTA)
1. Abra o painel Cloudflare: https://dash.cloudflare.com/.
2. Entre em Workers & Pages e escolha Create application / Create Worker.
3. Crie um Worker com o nome streamix-tmdb-api e faça o primeiro Deploy.
4. Abra o Worker criado e escolha Edit Code.
5. No arquivo principal do editor, substitua o conteúdo pelo conteúdo de worker/src/index.js deste pacote.
6. Clique em Deploy.
7. No Worker, abra Settings > Variables and Secrets > Add.
8. Escolha o tipo Secret.
9. Em Variable name, digite exatamente: TMDB_API_KEY
10. Em Value, cole a API Key (v3 auth) fornecida pelo TMDB. NÃO use o API Read Access Token neste Worker.
11. Salve e faça Deploy para aplicar o Secret.
12. Copie a URL workers.dev apresentada pelo Cloudflare. Ela terá um formato parecido com https://streamix-tmdb-api.SUBDOMINIO.workers.dev.

A chave precisa existir somente no Secret TMDB_API_KEY do Worker. Nunca a coloque em js/config.js, app.js, HTML, README, mensagens, capturas de tela, GitHub ou qualquer arquivo público.

PARTE B — TESTAR O BACKEND
Abra no navegador:
https://SEU-WORKER.SUBDOMINIO.workers.dev/api/health

A resposta esperada, se o Secret foi salvo, é semelhante a:
{"ok":true,"configured":true,"service":"STREAMIX TMDB Proxy"}

Se configured for false, o titular do Worker deve voltar a Settings > Variables and Secrets, confirmar o Secret TMDB_API_KEY e publicar a nova versão do Worker.

PARTE C — LIGAR O SITE AO BACKEND
1. Abra js/config.js.
2. Substitua o texto COLE_A_URL_DO_WORKER_AQUI_TERMINANDO_EM_/api pela URL do Worker seguida de /api. Exemplo ilustrativo:
   https://streamix-tmdb-api.SUBDOMINIO.workers.dev/api
3. Salve o arquivo.
4. Publique a alteração de js/config.js e js/app.js no repositório GitHub STREAMIX. Os caminhos devem continuar sendo /js/config.js e /js/app.js.
5. Aguarde o GitHub Pages atualizar e recarregue o site com Ctrl+F5.
6. O status abaixo dos filtros deverá indicar que o backend seguro está conectado.
7. Clique em Explorar TMDB. A lista em alta deve carregar; depois pesquise usando pelo menos 2 caracteres.

CORS / ORIGENS AUTORIZADAS
O Worker vem autorizado para:
- https://llandev.github.io (GitHub Pages do repositório STREAMIX)
- http://127.0.0.1:2222 e http://localhost:2222 (servidor local usado anteriormente)
- http://127.0.0.1:5500 e http://localhost:5500 (Live Server padrão)

Se o endereço GitHub Pages mudar de usuário/domínio, o titular do Worker deve atualizar ALLOWED_ORIGINS no arquivo worker/src/index.js e publicar novamente o Worker. O caminho /STREAMIX não entra na origem CORS, porque Origin contém somente protocolo e domínio.

ROTAS PERMITIDAS PELO WORKER
- GET /api/health
- GET /api/trending/all/week
- GET /api/search/multi?query=...
- GET /api/genre/movie/list
- GET /api/genre/tv/list
- GET /api/movie/{id}
- GET /api/tv/{id}

O Worker só permite leitura, limita as rotas e parâmetros, restringe origens de navegador e mantém respostas bem-sucedidas em cache por 10 minutos. O endpoint continua público para chamadas GET; CORS não é autenticação e não impede chamadas fora do navegador. Para uso maior, o titular do Worker deve configurar limites de tráfego/abuso no Cloudflare e acompanhar o consumo.

SEGURANÇA
- O arquivo js/config.js contém apenas a URL pública do Worker, nunca a chave TMDB.
- TMDB_API_KEY é um Secret do Cloudflare, não uma variável de texto no código.
- Não envie a chave no GitHub ou em mensagens.
- Se a chave já foi publicada em algum momento, revogue-a no TMDB e crie outra.
- Não ative cobrança ou plano pago sem revisão de um adulto responsável.

TMDB E DIREITOS
- A integração usa metadados, imagens e referências a trailers disponíveis no TMDB; não fornece filmes/episódios completos.
- A Fase 12 incorpora trailers oficiais do YouTube dentro da STREAMIX (`youtube-nocookie.com`), sem autoplay ou redirecionamento. Os IDs locais ficam em `data/catalog.json`; uma chave de trailer nunca autoriza o filme ou episódio completo.
- A seleção de perfis da Fase 12 apresenta “Who's watching?” centralizado, perfis em grade, cartão para adicionar perfil e controles para editar/remover, com avatares arredondados ou circulares.
- O botão “Assistir trailer” aparece somente quando há uma chave oficial válida. Se o provedor impedir a incorporação, a interface avisa e não abre uma página externa.
- O uso gratuito do TMDB é para finalidade não comercial e exige atribuição. O projeto mantém o logotipo aprovado e o aviso “This product uses the TMDB API but is not endorsed or certified by TMDB.”
- Caso o projeto passe a gerar receita, consulte o TMDB sobre licenciamento antes de continuar usando a API gratuita.
- Somente reproduza obras com autorização ou licença compatível. Big Buck Bunny continua sendo identificado com sua licença CC BY 3.0 e crédito da Blender Foundation.
- A cópia VOD local de Big Buck Bunny usa vídeo H.264 1080p e áudio AAC estéreo normalizado. Após os testes no player e a confirmação manual do usuário de áudio audível no Google Chrome, a disponibilidade está liberada no manifesto VOD do workspace. No pacote de publicação preparado, o arquivo é omitido e a disponibilidade é desativada para não apresentar uma fonte ausente como reproduzível; a referência e os créditos são mantidos.

DESENVOLVIMENTO LOCAL
- O catálogo local funciona abrindo o projeto pelo Live Server.
- Para testar chamadas ao Worker localmente, a origem local precisa estar na lista ALLOWED_ORIGINS.
- No navegador local, js/config.js deve conter a URL https:// do Worker publicado; o backend não deve ser executado a partir do arquivo estático.

PREPARAÇÃO DO PACOTE GITHUB — FASE 12
- O pacote inclui `assets/`, `css/`, `data/`, `js/`, `tests/`, `worker/`, `index.html`, `.gitignore`, este README e `CHANGELOG.md`.
- `ATUALIZAR_GITHUB.txt`, backups, `node_modules/` e `assets/vod/big-buck-bunny-1080p-normalized.mp4` não fazem parte do pacote.
- Dois arquivos órfãos e sem conteúdo utilizável (pôster Thor de 0 bytes e um arquivo MP4 de 69 bytes que contém apenas um caminho local) também são excluídos; não são referenciados pelo catálogo.
- Os clipes pequenos em `tests/codec-lab/media/` são fixtures sintéticas de teste de codecs; não são filmes completos nem arquivos temporários.
- A cópia de publicação marca Big Buck Bunny como indisponível até que uma fonte seja fornecida junto do site. O caminho `assets/vod/big-buck-bunny-1080p-normalized.mp4`, a licença CC BY 3.0, a fonte Wikimedia e a atribuição `© copyright 2008, Blender Foundation / www.bigbuckbunny.org` são preservados no manifesto e na interface.
- O arquivo `index.html` na raiz deste projeto é o ponto de entrada do site e contém as referências relativas `css/global.css`, `js/config.js`, `js/app.js` e `assets/favicon.png`.

DOCUMENTAÇÃO OFICIAL
- TMDB API: https://developer.themoviedb.org/docs
- TMDB autenticação: https://developer.themoviedb.org/docs/authentication-application
- Cloudflare Workers: https://developers.cloudflare.com/workers/get-started/dashboard/
- Cloudflare Secrets: https://developers.cloudflare.com/workers/configuration/secrets/


ATUALIZAÇÃO 6.1 — IDENTIDADE VISUAL E LOADING
- Favicon neon em assets/favicon.png.
- Tela inicial animada com brilho roxo/magenta e indicador de progresso.
- Indicador compacto durante pesquisas online no TMDB.
- URL do Worker configurada no js/config.js.
- Consulte ATUALIZAR_GITHUB.txt para substituir somente os arquivos do frontend no GitHub Pages.

FASE 7 — HISTÓRICO DE REPRODUÇÃO
- O histórico local registra somente a reprodução integral de conteúdos licenciados e identificados no catálogo.
- A seção “Continue explorando” permite retomar do último ponto, assistir novamente após a conclusão ou remover um item.
- O progresso é salvo com intervalo limitado e também ao pausar, concluir ou sair da página.
- Trailers e prévias técnicas não entram no histórico.

FASE 8 — PERFIS E PERSONALIZAÇÃO
- Os perfis, favoritos, favoritos da TV, histórico e perfil ativo são armazenados em `localStorage`; não há contas, senhas nem sincronização online. As preferências de áudio do player ficam em uma chave local separada.
- Na primeira migração, os favoritos e o histórico antigos são importados somente para o perfil inicial. Os dados legados permanecem como cópia de segurança.
- Cada perfil mantém sua própria lista, favoritos da TV e progresso de reprodução. Perfis antigos sem formato de avatar recebem o padrão quadrado arredondado sem perder os demais dados.
- A exclusão de um perfil exige confirmação e remove também os dados locais associados.
- A seleção apresenta “Who's watching?” em uma grade responsiva com avatares quadrados arredondados ou circulares; o cartão “Adicionar perfil” e as ações de editar/excluir mantêm as operações existentes.
- Selecione o perfil na barra lateral ou no cabeçalho do player para criar, editar, trocar ou excluir perfis.

FASE 9 — EXPERIÊNCIA PREMIUM
- O banner inicial destaca até três títulos marcados como destaque no catálogo local, usando seus títulos e imagens existentes. Os controles são acessíveis, aceitam teclado e controle remoto e não avançam automaticamente.
- Cards, foco, diálogos e estados vazios de pesquisa e favoritos receberam refinamentos visuais e de acessibilidade. A seção “Continue explorando” apresenta uma chamada contextual quando o histórico está vazio.
- O layout foi verificado em larguras de 320 px a 1920 px, sem rolagem horizontal nos tamanhos testados. As transições e animações respeitam `prefers-reduced-motion`.
- Os dados e a persistência das Fases 7 e 8, a lógica de trailers e a lógica de reprodução não foram modificados nesta fase; as alterações são de apresentação, acessibilidade e estados de interface.
- Limitação preexistente observada em 2026-11-29: a chamada ao backend TMDB apresentou erro CORS na origem local `http://127.0.0.1:8766`. O catálogo local continua disponível; não foram alterados Worker, configuração ou credenciais para tratar esse erro.

FASE 10 — STREAMIX LIVE HÍBRIDA (ESTADO ATUALIZADO NA FASE 10.1)
- A seção TV ao vivo separa os canais próprios STREAMIX do acesso complementar a plataformas parceiras.
- O canal demonstrativo `streamix-demo` foi removido do catálogo e da interface.
- `data/live-channels.json` separa `available` de `candidates`. Atualmente não há canais disponíveis; TV Câmara e Canal Gov aguardam teste manual real de áudio e vídeo.
- A interface não apresenta candidatos como transmissões disponíveis. Ela mostra links para as páginas oficiais e explica que a reprodução dentro da STREAMIX ainda não foi confirmada.
- O player oficial incorporado só pode ser usado por um canal HTTPS previamente validado manualmente para áudio e vídeo. A página hospedeira não tenta ler estado de mídia cross-origin e não trata o carregamento de iframe como prova de reprodução.
- O EPG permanece vazio enquanto não houver canais disponíveis e programação autorizada. Nenhum horário ou programa foi inventado.
- Favoritos de canais próprios continuam no campo `liveFavorites`, isolados por perfil e separados dos favoritos de filmes/séries e do histórico. Dados já salvos não são apagados pela remoção do canal demonstrativo.
- A Pluto TV permanece exclusivamente como link para `https://pluto.tv/br/watch/live/`, aberto em nova aba com aviso de saída da STREAMIX. Não há incorporação, scraping nem favoritos Pluto.

FASE 10.1 — STREAMIX REAL LIVE + EXPERIENCE
- Após o loading cinematográfico existente, a nova tela de boas-vindas apresenta a marca STREAMIX e o botão “Entrar na STREAMIX”.
- A logo original de `assets/favicon.png` também aparece no cabeçalho da seleção de perfis e continua sendo o favicon. A imagem é usada sem recorte ou distorção, com brilho neon sutil e animação compatível com `prefers-reduced-motion`.
- O botão abre o diálogo de perfis existente em modo de tela cheia, com o título “Who's watching?”. Criar um perfil continua selecionando-o; após a escolha, o app abre a interface personalizada.
- A seleção exige um perfil antes de chegar à página inicial. Escape e clique fora não fecham essa etapa; o gerenciamento normal de perfis e a troca posterior continuam disponíveis.
- TV Câmara e Canal Gov são somente candidatos. As rotas oficiais de incorporação ficam separadas no JSON, mas não são carregadas pela interface até haver validação manual de áudio e vídeo dentro da STREAMIX.
- TV Senado e Canal Saúde não foram adicionados: a auditoria não confirmou uma rota oficial adequada para incorporação contínua.
- Não foi possível confirmar manualmente áudio e vídeo reais dos candidatos nesta revisão. Portanto, nenhum canal foi marcado como reproduzível; não foram medidos falhas de mídia nem duração de sessão.
- Validação automatizada: criação, seleção, troca e persistência de perfil; isolamento de favoritos e histórico; catálogo e controles do player de filmes; EPG sem dados fictícios; Pluto; telas CSS de 320 px a 1920 px e `prefers-reduced-motion`. Os dados temporários de teste foram restaurados.
- Limitação preexistente: o backend TMDB apresentou erro CORS na origem local `http://127.0.0.1:8766`. Não foram alterados Worker, configuração TMDB, API Keys ou secrets para tratar esse erro.

FASE 11 — VOD REAL (ESTADO ATUAL)
- `data/vod-catalog.json` é o manifesto independente de reprodução. Metadados TMDB ou do catálogo não autorizam reprodução por si só.
- O botão “Assistir” só aparece quando a fonte completa, a licença/créditos, o estado `available` e a validação `verified` estão presentes. Não há fallback para trailer ou vídeo demonstrativo.
- Big Buck Bunny é a única fonte completa cadastrada, identificada com licença CC BY 3.0 e atribuição da Blender Foundation. `assets/vod/big-buck-bunny-1080p-normalized.mp4` preserva o vídeo H.264 1920×1080 do arquivo original fornecido e contém áudio AAC estéreo normalizado. A licença e os créditos permanecem no manifesto, na interface e nos metadados do arquivo.
- A medição do áudio original registrou -18,3 LUFS integrados, LRA 23,3 LU e pico verdadeiro +4,6 dBTP. A cópia atual usa áudio AAC estéreo normalizado para cerca de -14,4 LUFS, LRA 12,1 LU e pico verdadeiro -1,5 dBTP; o vídeo original foi preservado sem recompressão e o arquivo original anexado não foi alterado.
- Big Buck Bunny está `available` com validação `verified`: reprodução integral pelo player STREAMIX, H.264 1920×1080, pausa, seek, tela cheia, histórico/retomada e créditos finais verificados. O usuário confirmou manualmente áudio audível no Google Chrome ao abrir o MP4 completo. O diagnóstico automatizado do navegador de teste não decodificou AAC-LC (`canPlayType` vazio e nenhum byte de áudio decodificado); esses resultados foram preservados e não substituem a confirmação manual. A licença CC BY 3.0 e a atribuição da Blender Foundation permanecem no manifesto e na interface do player.
- O player HTML5 está preparado para MP4/WebM, seek, volume, tela cheia, legendas e opções de qualidade/faixa quando fornecidas pela fonte e pelo navegador. Reprodução real, legendas/faixas alternativas e troca de qualidade ainda não foram validadas.
- O manifesto oferece estrutura para temporadas/episódios, retomada individual e próximo episódio. Nenhum episódio ou fonte de série foi cadastrado; a interface informa que não há episódios autorizados disponíveis.
- O histórico continua separado por perfil. Progresso existente de um título indisponível permanece visível, mas a retomada fica desativada até a fonte voltar a ser validada. Trailers permanecem separados do histórico.
- HLS.js não foi instalado; não existe fonte HLS autorizada para justificar ou testar HLS nesta fase.
- Os arquivos da prévia demonstrativa (`assets/videos/streamix-preview.mp4`, `assets/videos/streamix-preview-poster.jpg` e `assets/captions/demo-pt.vtt`) foram removidos após busca global confirmar que não tinham outras referências.
- Verificações recentes: `node --check js/app.js`; parse do manifesto; `ffprobe` confirmou H.264/AAC estéreo, 1920×1080 e duração de 596,5 s; FFmpeg decodificou o arquivo completo sem erros; servidor local respondeu HTTP 206 com byte ranges; Chromium carregou metadados e dimensões e avançou o tempo após clique. Áudio audível por uma pessoa, reprodução contínua até os créditos, retomada e conclusão ainda não foram confirmados.
- Limitação preexistente: erro CORS do backend TMDB observado em `http://127.0.0.1:8766`; Worker, integração TMDB, secrets e API Keys não foram alterados.
