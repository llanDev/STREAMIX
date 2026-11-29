STREAMIX — FASE 5: CATÁLOGO ONLINE, TRAILERS E FILME LICENCIADO

ESTRUTURA
index.html
css/global.css
data/catalog.json
js/config.js        (configuração local da chave TMDB)
js/app.js           (catálogo, pesquisa, detalhes, trailers e player)
assets/posters/     (capas locais)
assets/videos/      (prévia técnica local do player)
assets/captions/    (legenda da prévia técnica)

COMO ABRIR
1. Extraia o ZIP.
2. No VS Code, use File > Open Folder e abra a pasta STREAMIX_fase5 (a que contém index.html, css, data, js e assets).
3. Clique com o botão direito em index.html e escolha Open with Live Server.
4. Não abra index.html diretamente por file://.

PARTE 1 — ATIVAR A API DO TMDB
1. Leia a documentação oficial: https://developer.themoviedb.org/docs
2. Acesse sua conta TMDB pelo computador e solicite uma chave de API nas configurações da conta.
3. Abra js/config.js.
4. Substitua COLE_SUA_CHAVE_API_V3_AQUI pela sua chave API V3, mantendo as aspas.
5. Salve o arquivo e atualize o site.
6. No catálogo, clique em “Explorar TMDB”.

IMPORTANTE SOBRE A CHAVE
- Não envie a chave neste chat, em capturas de tela ou em repositórios públicos.
- A chave V3 colocada em config.js fica visível para quem inspecionar o código do navegador. Isto serve apenas para testes locais/educacionais.
- Antes de publicar o site, mova as requisições do TMDB para um backend/proxy e guarde a chave no servidor.
- O acesso gratuito do TMDB é para uso não comercial e exige atribuição. Projetos comerciais precisam consultar o TMDB sobre licenciamento.
- O site inclui o aviso exigido pelo TMDB e um link para sua página oficial. Use o logotipo aprovado pelo TMDB sem modificá-lo.

PARTE 2 — BUSCAR O CATÁLOGO ONLINE
- Clique em “Explorar TMDB” para carregar itens em alta.
- Digite pelo menos 2 caracteres na busca para pesquisar filmes e séries.
- Os cards usam imagens, datas, sinopses e avaliações retornadas pelo TMDB.
- Abra os detalhes para solicitar informações complementares e um trailer do YouTube, quando houver um trailer do YouTube marcado como oficial no TMDB.
- A API retorna metadados e referências de vídeos; ela não fornece o filme completo.

PARTE 3 — TRAILERS DO YOUTUBE
- A ficha do título apresenta “Assistir trailer no YouTube” quando o TMDB tiver vídeo com site YouTube e tipo Trailer.
- O vídeo usa o player incorporado oficial do YouTube. Alguns trailers podem não permitir incorporação ou podem estar indisponíveis por região.
- A disponibilidade e os controles são geridos pelo YouTube.

PARTE 4 — BIG BUCK BUNNY (FILME COMPLETO)
- O catálogo inclui Big Buck Bunny, um curta de aproximadamente 9min57s.
- O vídeo é transmitido diretamente do Wikimedia Commons em WebM. É necessário ter internet.
- Licença informada na página do arquivo: Creative Commons Attribution 3.0 (CC BY 3.0).
- Fonte: https://commons.wikimedia.org/wiki/File:Big_Buck_Bunny_alt.webm
- Licença: https://creativecommons.org/licenses/by/3.0/
- Atribuição: © copyright 2008, Blender Foundation / www.bigbuckbunny.org.
- Ao exibir o filme completo, mantenha os créditos finais incluídos na obra. Consulte também https://peach.blender.org/about/.
- A hospedagem e disponibilidade do arquivo externo dependem do Wikimedia Commons; não é um arquivo incluído no ZIP.

PLAYER
- Para Big Buck Bunny, o botão abre o filme completo licenciado.
- Para títulos comerciais, o botão continua abrindo a prévia técnica local do STREAMIX, não o filme comercial.
- Trailers abrem em um player incorporado do YouTube.

LIMITAÇÕES E PRÓXIMAS ETAPAS
- TMDB fornece dados e imagens, não direitos de exibição nem arquivos de filmes completos.
- A API gratuita TMDB é apenas para projetos não comerciais, conforme suas condições atuais.
- Para publicação pública, use backend para proteger a chave e valide direitos/licenças de cada vídeo.
- O histórico de reprodução e perfis ainda não estão implementados.
