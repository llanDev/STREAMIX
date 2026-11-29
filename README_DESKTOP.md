# STREAMIX Desktop

Versão desktop inicial do STREAMIX para Windows e macOS, construída com Electron.

## Como funciona

Esta primeira versão abre a versão oficial do STREAMIX publicada no GitHub Pages:

`https://llandev.github.io/STREAMIX/`

Isso permite que atualizações feitas no site também apareçam no aplicativo sem reconstruir o instalador a cada mudança. O aplicativo precisa de internet para abrir o site, consultar o TMDB e carregar vídeos online. Ele não é uma versão offline/autônoma do catálogo.

## Teste local

Requer Node.js 22 ou superior.

```bash
cd desktop
npm install
npm start
```

## Gerar instalador local

No Windows:

```bash
npm run dist:win
```

No macOS:

```bash
npm run dist:mac
```

Os arquivos serão criados na pasta `desktop/dist/`.

## Gerar os dois sistemas pelo GitHub Actions

O workflow `.github/workflows/build-desktop.yml` usa runners do Windows e macOS para construir cada formato no sistema apropriado. Depois do commit, abra Actions no GitHub, selecione “Build STREAMIX Desktop” e confira os artefatos no fim de cada execução. Também é possível iniciar manualmente com “Run workflow”.

- Windows: instalador NSIS `.exe`, arquitetura x64.
- macOS: `.dmg` e `.zip`, build universal para Intel e Apple Silicon.

A documentação do electron-builder alerta que builds e assinatura do macOS devem ocorrer em ambiente macOS. <https://www.electron.build/v26/docs/features/multi-platform-build/>

## Avisos de distribuição

- Os instaladores desta configuração não são assinados/notarizados. O Windows pode mostrar aviso do SmartScreen; o macOS pode mostrar alerta de desenvolvedor não identificado. Não desative as proteções do sistema para contornar esses avisos.
- Para distribuir publicamente com confiança, será necessário configurar assinatura de código e notarização, com certificados/contas apropriados e supervisão de um responsável.
- O app abre somente a versão HTTPS publicada no domínio oficial do GitHub Pages. Links externos HTTPS são abertos no navegador padrão.
- A chave TMDB permanece no backend Cloudflare; não coloque credenciais nos arquivos do desktop ou no repositório.
