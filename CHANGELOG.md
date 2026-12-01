# Histórico de desenvolvimento — STREAMIX

Este documento registra a evolução do STREAMIX por fases. Ele resume os recursos desenvolvidos ao longo do projeto; não altera nem recria as mensagens dos commits antigos do Git.

## Referência desta revisão

- Estado auditado em **2026-11-29**: a versão disponível no workspace contém as Fases 1 a 11.
- Não foi encontrada uma versão semântica, uma tag de release ou datas de lançamento para cada fase nos arquivos locais. As datas históricas não foram inferidas; a data acima identifica esta revisão documental.
- Os itens abaixo descrevem a implementação e o histórico registrado, não significam que serviços externos ou credenciais estejam incluídos no backup.

## Fase 1 — Estrutura inicial do projeto

### Adicionado
- Estrutura inicial do site STREAMIX.
- Identidade visual escura com destaque em roxo.
- Navegação lateral, cabeçalho, campo de busca e seção principal de destaque.
- Áreas iniciais para catálogo, favoritos e navegação entre seções.
- Layout responsivo para diferentes tamanhos de tela.

## Fase 2 — Catálogo dinâmico

### Adicionado
- Carregamento dos dados do catálogo a partir de arquivos JSON.
- Separação dos dados de filmes e séries e, posteriormente, organização em um catálogo unificado.
- Filtros para todos os títulos, filmes, séries e favoritos.
- Pesquisa por título, gênero, ano e sinopse.
- Janela de detalhes para cada título.
- Favoritos salvos localmente no navegador com `localStorage`.
- Navegação por teclado entre os cards.

### Melhorado
- Estados de carregamento, catálogo vazio e erro.
- Responsividade e acessibilidade básica, incluindo foco visível e rótulos para controles.

## Fase 3 — Evolução visual do catálogo

### Melhorado
- Cards de filmes e séries com apresentação visual aprimorada.
- Capas ilustrativas estilizadas para diferenciar os títulos.
- Exibição de tipo de conteúdo, gênero, ano e informações complementares.
- Efeitos visuais ao passar o cursor e ajustes de espaçamento e proporções dos cards.
- Preservação dos filtros, da pesquisa, dos favoritos e da janela de detalhes.

## Fase 4 — Player de vídeo

### Adicionado
- Player integrado à interface do STREAMIX.
- Controles de reprodução e pausa.
- Barra de progresso para avançar e retroceder.
- Controle de volume e opção de tela cheia.
- Suporte a legendas quando há uma faixa de legenda disponível.
- Estados e mensagens de carregamento e erro.
- Vídeo local de demonstração para testar o funcionamento do player.

## Fase 5 — Catálogo com títulos reais e conteúdo de demonstração

### Adicionado
- Catálogo demonstrativo com títulos reais de filmes e séries, incluindo Encanto, A Família Mitchell e a Revolta das Máquinas, Super Mario Bros. O Filme, Paddington 2, Avatar: A Lenda de Aang, Hilda, Bluey e Nosso Planeta.
- Capas ilustrativas próprias para os títulos do catálogo.
- Integração de trailers disponíveis por incorporação do YouTube.
- Big Buck Bunny como conteúdo completo de demonstração no player, sob licença Creative Commons Attribution 3.0; a atribuição e os créditos da obra devem ser preservados.

### Observações
- O catálogo contém metadados de obras reais, mas isso não significa que o STREAMIX tenha direitos para transmitir os filmes ou episódios comerciais completos.
- A reprodução integral de outros títulos depende de autorização, licença ou de uma fonte de distribuição que permita esse uso.
- As capas ilustrativas do protótipo não são necessariamente os pôsteres oficiais dos distribuidores.

## Fase 6 — Integração com TMDB por backend

### Adicionado
- Backend Cloudflare Worker para intermediar as consultas do site à API do TMDB.
- Segredo `TMDB_API_KEY` configurado no ambiente Production do Worker, em vez de inserir a chave privada no JavaScript público.
- Rota de diagnóstico `/api/health` para verificar o estado do serviço e se a chave está configurada.
- Consultas de tendências e pesquisa de filmes e séries por meio do backend.
- Uso dos metadados retornados pelo TMDB, como títulos, sinopses, datas, avaliações e caminhos de pôsteres.
- Integração da interface com a URL pública do Worker por meio de `js/config.js`.

### Verificações realizadas durante o desenvolvimento
- A rota `/api/health` retornou `ok: true` e `configured: true`.
- Uma consulta de tendências retornou resultados de filmes e séries do TMDB.
- A pesquisa e a exibição de resultados foram verificadas no ambiente local durante o teste da interface.

### Observações
- O resultado `configured: true` confirma que o Worker reconhece a presença do segredo; a autenticação com o TMDB deve ser validada também por consultas reais.
- A chave TMDB não deve ser colocada no repositório público. Ela deve permanecer como Secret no backend.
- O uso da API TMDB deve respeitar os termos e requisitos de atribuição aplicáveis ao projeto.

## Publicação

- Repositório do projeto: `llandev/STREAMIX`.
- Site publicado pelo GitHub Pages.
- Backend de integração publicado como Cloudflare Worker.
- As atualizações do site são feitas no repositório; o backend é mantido separadamente no diretório `worker` e implantado no Cloudflare.

## Próximos passos planejados

- Continuar testando a pesquisa TMDB no endereço público do GitHub Pages.
- Verificar detalhes e trailers para diferentes filmes e séries.
- Melhorar o tratamento de erros, carregamento e resultados vazios.
- Evoluir o player e integrar somente conteúdos cuja reprodução seja autorizada.


## Fase 6.1 — Identidade visual e carregamento cinematográfico

### Adicionado
- Favicon neon exclusivo em `assets/favicon.png`, integrado ao HTML.
- Tela inicial animada com o logo STREAMIX, órbitas neon, partículas e transição suave.
- Indicador animado durante buscas online no TMDB.
- Mensagens por etapa durante a inicialização e verificação do backend.
- Failsafe para evitar que a tela de carregamento permaneça aberta indefinidamente se uma verificação de rede demorar.

### Melhorado
- Respeito à preferência do navegador por movimento reduzido.
- URL pública do Worker configurada em `js/config.js`; a chave TMDB permanece somente como Secret no backend.

## Fase 7 — Histórico de reprodução e continuar assistindo

### Adicionado
- Histórico salvo no `localStorage` somente para itens com URL de vídeo, licença, URL da licença, fonte e atribuição identificadas no catálogo. No catálogo local auditado, Big Buck Bunny é o item que atende a esses requisitos.
- Retomada a partir do último ponto salvo e exibição dos conteúdos recentes na seção “Continue explorando”.
- Remoção individual de itens do histórico.
- Salvamento de progresso no máximo a cada 10 segundos durante a reprodução e também ao pausar, concluir ou sair da página; a atualização ao ocultar a página respeita o intervalo de salvamento.
- Histórico limitado a 50 registros, com deduplicação por conteúdo e ordenação pela atualização mais recente.
- Um item é marcado como concluído quando a reprodução termina ou alcança pelo menos 95% da duração; itens concluídos podem ser reproduzidos novamente desde o início.

### Preservado
- Trailers do YouTube e prévias técnicas não são tratados como filmes completos nem registrados no histórico.
- Catálogo, busca, filtros, favoritos, detalhes, player e integração TMDB permanecem disponíveis.

## Fase 8 — Perfis e personalização

### Adicionado
- Seleção, criação, edição e exclusão confirmada de perfis locais, com oito avatares predefinidos.
- Perfil ativo e dados de cada perfil persistidos no documento `streamix-profiles-v1` do `localStorage`; não há contas, senhas nem sincronização online.
- Favoritos e histórico isolados por perfil; a troca atualiza imediatamente catálogo, estado dos favoritos, detalhes e seção de histórico.
- Migração idempotente de `streamix-favorites` e `streamix-watch-history` somente para `profile-default`. Favoritos são deduplicados, entradas repetidas do histórico são consolidadas pela atualização mais recente e as chaves legadas permanecem intactas.
- O perfil que inicia uma reprodução completa é capturado na sessão. Trocar de perfil pelo cabeçalho do player não interrompe a reprodução nem transfere seu progresso para o novo perfil.
- A exclusão exige confirmação explícita, informa a remoção dos favoritos e do histórico daquele perfil e impede excluir o último perfil.
- Interface adaptável a celular, tablet, desktop e telas maiores; a lista de perfis também aceita navegação pelas setas do teclado.

### Preservado
- A exclusão exige confirmação e informa que os favoritos e o histórico daquele perfil também serão removidos.
- A autorização de reprodução, o tratamento de trailers/prévias e as regras de progresso da Fase 7 foram mantidos.
- Worker, configuração TMDB, secrets e API keys não foram alterados.

### Integridade do armazenamento
- O documento salvo é validado ao carregar. Dados malformados não são sobrescritos silenciosamente; a interface informa que alterações não poderão ser persistidas.
- A inicialização da migração verifica o armazenamento gravado; os dados legados são mantidos para permitir nova tentativa caso a persistência falhe.

## Atualização documental — 2026-11-29

- README e código foram conferidos com o estado atual do workspace antes desta revisão.
- O histórico acima foi detalhado sem atribuir datas ou versões não encontradas nas fontes locais.
- Não foram alterados funcionalidades, frontend, integração TMDB, Cloudflare Worker ou credenciais nesta atualização documental.

## Fase 9 — Experiência Premium (2026-11-29)

### Melhorado
- Banner inicial dinâmico com até três itens destacados do catálogo local; título, sinopse e imagem são obtidos do próprio catálogo. Não há reprodução automática de slides.
- Removido o fundo de imagem remoto anterior do banner, garantindo que a arte exibida venha exclusivamente das capas locais dos destaques.
- Indicadores do banner convertidos em botões acessíveis com nomes, estado selecionado e navegação por setas, `Home` e `End`, compatível com teclado e controles remotos que enviam essas teclas.
- Cards, foco visível, diálogos e transições refinados sem substituir componentes existentes.
- Estados vazios contextuais para busca, favoritos e filtros; a chamada de catálogo do histórico vazio também foi aprimorada.
- Feedback de carregamento com `aria-busy` e ajustes responsivos de layout para larguras entre 320 px e 1920 px.
- Animações e transições respeitam `prefers-reduced-motion`.

### Preservado
- Favoritos, histórico, retomada, perfis, migração e dados locais das Fases 7 e 8 não foram alterados.
- A sessão de reprodução continua associada ao perfil que a iniciou quando o perfil ativo muda.
- Trailers e prévias técnicas continuam distintos de reprodução integral; a autorização e a persistência da reprodução não foram alteradas. O player recebeu apenas refinamentos visuais e de acessibilidade.
- Cloudflare Worker, `js/config.js`, integração TMDB, secrets e API keys não foram alterados.

### Verificações da implementação
- `node --check js/app.js`: aprovado.
- Testes no navegador: seleção dos três destaques conferida contra `data/catalog.json`; clique, setas, `Home` e `End` atualizaram o slide e seu estado acessível.
- Estados vazios de busca e favoritos, ações para limpar/restaurar o catálogo e chamada do histórico vazio foram exercitados.
- Regressão de perfis: criação, seleção, troca, persistência após recarga, isolamento de favoritos/histórico e confirmação de exclusão verificadas. Dados temporários dos testes foram removidos.
- Regressão de reprodução: retomada a partir de 180 segundos, salvamento após busca para 298,5 segundos, controles de mudo/busca e permanência do progresso no perfil que iniciou a sessão foram verificados. Uma prévia técnica não criou entrada no histórico.
- Larguras CSS de 320, 390, 700, 702, 768, 820, 821, 1024, 1440 e 1920 px foram verificadas sem rolagem horizontal. A preferência por movimento reduzido foi confirmada.

### Limitações observadas no ambiente local
- A integração TMDB reportou CORS na origem `http://127.0.0.1:8766`; trata-se de uma questão preexistente desse ambiente e não foi corrigida nesta fase.
- As requisições de vídeo foram interrompidas pelo navegador durante a automação/fechamento das janelas. Assim, foram verificadas a interface, os controles e a associação/retomada do progresso com metadados controlados, mas não uma sessão contínua de streaming externo.

## Fase 10 — STREAMIX LIVE híbrida (2026-11-29)

### Adicionado
- Seção de TV ao vivo dividida entre **Canais STREAMIX** e **Plataformas parceiras**, sem misturar a TV própria com serviços externos.
- Catálogo local `data/live-channels.json`, inicialmente com um canal de demonstração explicitamente identificado, sem fonte de transmissão, autorização ou programação fictícia.
- Busca, filtro por categoria e filtro de canais favoritos; botões acessíveis para abrir o canal, consultar o EPG e marcar/remover favoritos.
- EPG que apresenta apenas dados fornecidos no catálogo e informa quando não existe programação autorizada. Os horários são formatados a partir dos dados de cada programa.
- Player independente para canais STREAMIX. Apenas um canal `licensed` com endereço HTTPS e metadados de licença, fonte e atribuição pode iniciar reprodução; indisponibilidade, falta de fonte, formato incompatível e falha de reprodução são informados na interface.
- Campo `liveFavorites` no perfil atual para persistir favoritos dos canais próprios separadamente de favoritos de filmes/séries e do histórico; a migração de dados anteriores não transfere itens para essa lista.
- Cartão da Pluto TV com link exclusivo para `https://pluto.tv/br/watch/live/`, aberto em nova aba com `noopener noreferrer` e aviso explícito de saída da STREAMIX.

### Preservado
- O player ao vivo não é o player de filmes/séries e não gera registros no histórico da Fase 7.
- Catálogo local, favoritos do catálogo, perfis, histórico, retomada, detalhes e player de filmes/séries permanecem independentes dos novos canais.
- Não foram adicionados iframe, scraping, chamadas ou URLs de transmissões Pluto TV. Não houve alteração no Worker, integração TMDB, secrets ou API keys.
- O layout da seção mantém a identidade escura/neon, controles focáveis e comportamento de movimento reduzido.

### Verificações da implementação
- `node --check js/app.js`: aprovado; `data/live-channels.json` validado como JSON e confirmado sem fonte ou programação no canal demonstrativo.
- Navegador: catálogo com nove cards preservado; seção TV mostra o canal demo, status sem transmissão e EPG sem horários inventados.
- Favoritos: canais persistem em `liveFavorites`, sem alteração nos arrays de favoritos do catálogo ou histórico; criação e troca de perfil atualizaram a estrela conforme o perfil ativo.
- Migração: duplicatas de favoritos legados foram consolidadas; favoritos e histórico migraram uma vez para o perfil inicial, sem preencher `liveFavorites`, e permaneceram estáveis após recarregar.
- Histórico Fase 7: card de Big Buck Bunny exibiu progresso de 10%, abriu a retomada para a fonte autorizada e pôde ser removido. Abrir a prévia técnica de Encanto não criou histórico.
- TV própria: abrir o canal demo mostrou o aviso de demonstração sem iniciar o elemento de vídeo; EPG, busca, filtro de favoritos, categoria por teclado e navegação para a seção foram exercitados.
- Pluto: destino, nova aba e `rel="noopener noreferrer"` conferidos.
- Responsividade: larguras CSS de 320, 375, 768, 1280 e 1920 px conferidas sem conteúdo exceder a largura visível; `prefers-reduced-motion` foi detectado.
- Os dados locais do navegador usados durante os testes foram restaurados ao estado anterior.

### Limitações observadas
- O catálogo começa sem fontes autorizadas de canais e sem programação EPG; portanto, não há transmissão própria real para tocar. A integração depende da inclusão futura de fontes e dados autorizados no JSON.
- A reprodução externa de Big Buck Bunny foi iniciada para verificar a retomada, mas a automação interrompeu a requisição ao fechar o player; uma sessão contínua de streaming não foi validada.
- O backend TMDB continua registrando erro CORS no ambiente local `http://127.0.0.1:8766`, já observado antes desta fase. Worker, configuração e credenciais não foram alterados.

## Fase 10.1 — STREAMIX Real Live + Experience (2026-11-29)

### Implementado
- Mantido o loading cinematográfico e acrescentada uma tela de boas-vindas com identidade STREAMIX e o botão “Entrar na STREAMIX”.
- O diálogo de perfis existente foi reutilizado como seleção em tela cheia, com o título “Quem está assistindo?”. O usuário precisa selecionar um perfil antes de abrir a página inicial; Escape e clique fora não encerram essa etapa.
- Criar perfil durante a seleção continua escolhendo o novo perfil. Seleção, criação, troca posterior e persistência usam o armazenamento local já existente; não foi alterado o esquema dos perfis.
- Removido `streamix-demo` do catálogo de canais e da interface.
- `data/live-channels.json` agora separa canais `available` de `candidates`. O catálogo atual contém zero canais disponíveis e dois candidatos oficiais pendentes: TV Câmara e Canal Gov.
- Os candidatos aparecem somente como links para suas páginas oficiais, identificados como não validados. Seus embeds não são carregados na interface de produção nem apresentados como transmissões disponíveis.
- A validação dos canais disponíveis exige URLs HTTPS dos hosts oficiais permitidos e confirmação manual separada de áudio e vídeo com data. O player oficial usa iframe apenas para canais que atendam a esses requisitos.
- O estado do iframe não é lido por JavaScript da página principal. O status explica que o carregamento do frame não confirma reprodução e oferece a página oficial da emissora como alternativa.
- EPG continua vazio até existirem canais disponíveis e dados de programação autorizados. A Pluto TV permanece no destino oficial externo, em nova aba, sem incorporação ou mistura com favoritos próprios.
- A tela de entrada e as novas regras visuais respeitam `prefers-reduced-motion`; o seletor de perfis foi ajustado para telas de 320 px a 1920 px.

### Testes e regressões
- `node --check js/app.js`: aprovado. O JSON foi parseado e validado: zero canais disponíveis, dois candidatos pendentes e nenhuma entrada `streamix-demo`.
- Navegador: tela de boas-vindas, passagem à seleção, bloqueio de Escape, criação e seleção de perfil, troca posterior e persistência do perfil ativo após recarga. As interações automatizadas de fluxo foram feitas por teclado.
- Regressão de favoritos e histórico: dados temporários controlados foram exibidos no perfil inicial, permaneceram ausentes em um perfil novo e voltaram após a troca; os dados locais originais foram restaurados ao final.
- Catálogo continuou com nove títulos; controles do player de filmes/séries (`streamVideo`, play, busca e tela cheia) continuam presentes. Nenhuma alteração foi feita na lógica de reprodução ou no histórico da Fase 7.
- STREAMIX LIVE: zero cards de canal, dois links oficiais candidatos, zero itens EPG, Pluto no destino oficial e iframe sem fonte enquanto nenhum canal estiver validado.
- Larguras CSS verificadas: 320, 375, 480, 700, 768, 1024, 1440 e 1920 px. O diálogo de entrada e a seleção não excederam a largura disponível; não houve rolagem horizontal. Com movimento reduzido, `prefers-reduced-motion` foi detectado e a animação do símbolo da entrada ficou desativada.

### Limitações e validação manual pendente
- Não houve confirmação manual de vídeo e áudio dos embeds TV Câmara e Canal Gov dentro da STREAMIX. Portanto, ambos continuam indisponíveis e não foram medidos qualidade, falhas ou duração de sessão. O carregamento de iframe, isoladamente, não foi tratado como teste de reprodução.
- A automação do navegador não oferece captura de áudio; não foi possível concluir os testes audiovisuais manuais exigidos. Os links oficiais estão disponíveis para que a validação seja feita em um navegador com observação de áudio e vídeo.
- TV Senado e Canal Saúde continuam fora da integração, pois a auditoria anterior não confirmou uma rota oficial adequada para incorporação.
- Erro CORS TMDB na origem local `http://127.0.0.1:8766` observado antes desta fase; não foram alterados Cloudflare Worker, configuração TMDB, API Keys ou secrets.

### Identidade visual oficial (2026-11-29)
- Confirmado que `assets/favicon.png` existe, mede 256 × 256 px e é idêntico por SHA-256 à logo incluída no backup `STREAMIX_BACKUP_FASE10_LIVE_HIBRIDA.zip`.
- Substituído o “S” genérico da boas-vindas pela imagem oficial; a mesma identidade foi adicionada ao cabeçalho da seleção de perfis. O nome STREAMIX permanece integrado à composição e o favicon não foi alterado.
- A logo mantém proporção e enquadramento originais, sem fundo de cartão criado em CSS; recebe brilho neon discreto e uma composição que integra o fundo escuro da imagem ao fundo da tela.
- A entrada continua responsiva e a animação é desativada com `prefers-reduced-motion`. A confirmação visual foi feita na tela de boas-vindas e no cabeçalho de perfis.

## Fase 11 — VOD real (2026-11-29)

### Implementado
- Adicionado `data/vod-catalog.json` como manifesto separado para fontes completas, licença, atribuição, disponibilidade e validação. Metadados do catálogo/TMDB e trailers não habilitam reprodução.
- A disponibilidade é fail-closed: o botão “Assistir” só aparece quando a fonte é MP4/WebM, há licença/fonte/atribuição, `availability` está como `available` e a validação está marcada `verified`.
- Removido o fallback para prévia local do player, a legenda demonstrativa e os campos de fonte/licença do registro principal em `data/catalog.json`. Os arquivos `assets/videos/streamix-preview.mp4`, `assets/videos/streamix-preview-poster.jpg` e `assets/captions/demo-pt.vtt` foram apagados após busca em todo o projeto não encontrar outras referências.
- O player HTML5 usa a fonte VOD autorizada e apresenta erros de carregamento sem substituir o conteúdo por trailer ou demonstração. Estão preparados controles de play/pausa, volume, seek, tela cheia, legendas quando fornecidas, seleção de qualidade quando houver fontes alternativas e escolha de faixas de áudio quando o navegador expuser essa API.
- O manifesto contém a estrutura de séries/temporadas/episódios esperada pelo player, e a interface mostra um estado vazio até serem cadastrados episódios reais e autorizados. Implementadas também a retomada por ID de episódio e a oferta de próximo episódio somente quando existir registro consecutivo validado.
- O histórico permanece no armazenamento individual por perfil. Entradas legadas de títulos agora indisponíveis continuam visíveis com o progresso preservado; a retomada fica desativada até a fonte voltar a ser validada.
- Big Buck Bunny é a única obra completa cadastrada, mantendo CC BY 3.0 e a atribuição `© copyright 2008, Blender Foundation / www.bigbuckbunny.org`. A cópia H.264/AAC local atual está em `assets/vod/big-buck-bunny-1080p-normalized.mp4`; a disponibilidade continua bloqueada até validação manual.
- HLS.js não foi adicionado: não foi encontrada fonte HLS autorizada para justificar ou testar suporte HLS.

### Testes executados
- `node --check js/app.js`: aprovado.
- `data/catalog.json` e `data/vod-catalog.json`: parseados como JSON; catálogo contém nove itens, um registro VOD e nenhuma fonte marcada disponível.
- Navegador: catálogo com nove cards; Big Buck Bunny mostra mensagem de incompatibilidade e não mostra botão “Assistir”; a série Avatar informa que não há temporadas/episódios cadastrados, sem criar dados fictícios.
- Regressão de histórico: um progresso temporário de 45% para Big Buck Bunny continuou visível com retomada desativada enquanto a fonte está indisponível. O armazenamento de perfis foi restaurado ao estado anterior ao teste.
- A URL autorizada respondeu a uma requisição de faixa HTTP `206 Partial Content`, `video/webm`, com `Accept-Ranges: bytes` e `Access-Control-Allow-Origin: *`.
- A tentativa anterior da fonte VP9/Opus falhou no navegador (`MediaError 4`). A atualização abaixo substitui essa fonte candidata por uma cópia compatível MP4, sem habilitar o título antes da validação completa.

### Limitações e validação pendente
- A fonte é completa e possui licença CC BY 3.0, mas não houve confirmação de vídeo, áudio audível, seek, retomada durante uma reprodução, conclusão ou sessão contínua. Por isso, `availability` permanece `unavailable`, `validation.status` permanece `pending` e o botão funcional não é exibido.
- Nenhum filme comercial ou episódio de série tem fonte completa autorizada cadastrada. Os quatro títulos de séries permanecem apenas como metadados; não há temporadas, episódios ou fontes VOD cadastradas.
- Legendas, faixas alternativas, seleção de qualidade e próximo episódio só podem ser validados quando houver fonte real que forneça esses dados; não foram declarados como testados.
- HLS permanece não implementado até haver fonte HLS autorizada. Não foram alterados Cloudflare Worker, `js/config.js`, TMDB, secrets, API Keys ou STREAMIX LIVE.
- O erro CORS do backend TMDB em `http://127.0.0.1:8766` continua sendo uma limitação preexistente do ambiente local; não foi alterado para tratá-lo.

## Atualização — Big Buck Bunny 1080p e áudio normalizado (2026-11-29)

### Implementado
- Adicionada `assets/vod/big-buck-bunny-1080p-normalized.mp4`, derivada do arquivo original fornecido. O fluxo de vídeo H.264 1920×1080 foi copiado sem recompressão; o áudio 5.1 foi convertido para AAC estéreo.
- O áudio original foi medido em -18,3 LUFS integrados, LRA 23,3 LU e pico verdadeiro +4,6 dBTP. A cópia normalizada mede -16,2 LUFS integrados, LRA 16,8 LU e pico verdadeiro -1,5 dBTP. A original permaneceu intacta; nenhum ganho foi aplicado ao volume do sistema operacional.
- O manifesto aponta para a cópia MP4 local e mantém a atribuição CC BY 3.0. Os créditos finais foram preservados por cópia integral do fluxo de vídeo e também registrados nos metadados do MP4.

### Validação e estado
- `ffprobe` confirmou H.264 Main, AAC-LC estéreo 48 kHz, 1920×1080 e duração de 596,5 s; FFmpeg decodificou a cópia completa sem erros.
- No Chromium visível, o MP4 carregou metadados e dimensões 1920×1080 sem erro; após clique em Reproduzir, o tempo avançou. O servidor de teste suporta byte ranges para seek.
- A automação não permite confirmar audição humana. A audibilidade, a reprodução contínua até os créditos finais, retomada e conclusão ainda aguardam teste manual; por segurança, `availability` continua `unavailable` e `validation.status` permanece `pending`.
- O navegador de teste fica em `http://127.0.0.1:8765/`, com o vídeo carregado e pausado para início manual. A prévia de teste foi preparada diretamente na aba e não altera o status oficial do catálogo.

## Atualização — áudio mais alto na cópia local de Big Buck Bunny (2026-11-29)

- Substituída a cópia MP4 local pelo áudio AAC estéreo refinado: aproximadamente -14,4 LUFS integrados, LRA 12,1 LU e pico verdadeiro -1,5 dBTP. O fluxo H.264 1080p foi copiado sem recompressão, a duração integral e os créditos finais foram preservados.
- `ffprobe` confirmou H.264 Main, AAC-LC estéreo 48 kHz, 1920×1080 e duração de 596,5 s; a decodificação completa da nova cópia terminou sem erros.
- O arquivo anexado original permanece intacto. A normalização altera o áudio da cópia de reprodução, não o volume do sistema operacional nem o controle global de volume do player.
- A cópia ainda é candidata: reprodução audível não foi confirmada por uma pessoa, portanto Big Buck Bunny permanece `unavailable` com validação `pending`.

## Fase 12 — trailers incorporados (2026-11-29)

- Adicionados IDs verificados de trailers oficiais do YouTube para Encanto, A Família Mitchell e a Revolta das Máquinas, Super Mario Bros. O Filme, Paddington 2 e Nosso Planeta, consultados nas páginas de vídeos do TMDB.
- O botão “Assistir trailer” aparece nos detalhes e nos destaques da página inicial quando há um trailer oficial válido; a reprodução usa `youtube-nocookie.com` dentro do player STREAMIX.
- O iframe não inicia reprodução automaticamente. A mensagem de indisponibilidade explica que a incorporação pode ser bloqueada pelo provedor, sem redirecionamento externo.
- O player VOD continua separado: trailers pausam e limpam a fonte HTML5, não gravam histórico e não alteram a autorização no manifesto.
- Avatar: A Lenda de Aang, Hilda, Bluey e Big Buck Bunny permanecem sem botão porque não há trailer cadastrado nas respectivas páginas de vídeos do TMDB consultadas nesta auditoria.

## Fase 12 — seleção de perfis e preparação para publicação (2026-12-01)

### Seleção de perfis
- A seleção exibe “Who's watching?” centralizado e perfis lado a lado em uma grade responsiva.
- Foram mantidas as ações existentes de adicionar, editar, remover e trocar perfis; os avatares podem ser arredondados ou circulares.
- Favoritos, favoritos de TV e histórico continuam no armazenamento local separado por perfil. Não foi implementada autenticação de contas.

### Preparação do pacote GitHub
- O pacote de publicação inclui `assets/`, `css/`, `data/`, `js/`, `tests/`, `worker/`, `index.html`, `.gitignore`, `README.txt` e este changelog.
- `ATUALIZAR_GITHUB.txt`, backups, `node_modules/` e o MP4 grande `assets/vod/big-buck-bunny-1080p-normalized.mp4` ficam fora do pacote. A cópia MP4 local permanece no workspace e é ignorada pelo Git.
- Dois arquivos órfãos não funcionais (um pôster Thor vazio de 0 bytes e um arquivo de 69 bytes contendo somente um caminho local) também ficam fora; o catálogo não os referencia.
- A cópia de publicação mantém no manifesto a referência do arquivo, a fonte Wikimedia, a licença CC BY 3.0 e a atribuição completa da Blender Foundation. Como o MP4 não acompanha a publicação, somente a cópia do manifesto no pacote marca a disponibilidade como `unavailable`; o manifesto local do workspace não é alterado.
- `tests/codec-lab/media/` contém apenas três fixtures sintéticas pequenas de codecs; não foram encontrados vídeos grandes ou arquivos temporários em `tests/`.
- A inspeção do Worker encontrou apenas leitura de `TMDB_API_KEY` do Secret do ambiente e instruções para não publicá-la; não foram encontrados valores concretos de credenciais nos arquivos de `worker/`.
- Os caminhos relativos do ponto de entrada `index.html` e os recursos de catálogo foram conferidos. Nenhuma publicação ou envio ao GitHub foi executado.
