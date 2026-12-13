# MyGuitar

Aplicativo musical estático, pronto para GitHub Pages.

## Publicar

1. Envie **o conteúdo desta pasta** para a raiz do repositório MyGuitar.
2. Em **Settings → Pages**, escolha **Deploy from a branch**, branch **main**, pasta **/(root)**.
3. Acesse https://starlixdev.github.io/MyGuitar/.

O arquivo index.html já é a entrada do aplicativo. Não é necessário Node.js no servidor nem instalar dependências. A base desta versão é /MyGuitar/. Para outro nome de repositório/domínio, gere novamente a distribuição com a base adequada.

Importação de partituras/MIDI, síntese, amostras, edição, gravação e transcrição são executadas no navegador. Permissões de áudio/MIDI dependem de uma ação do usuário e de suporte do navegador. HTTPS é fornecido pelo Pages. Não há login, API de conta nem assistente remoto nesta distribuição.

As músicas e preferências ficam no armazenamento local do navegador/origem. O site não envia automaticamente áudio ou músicas.

Os avisos de licença estão nos módulos e nos arquivos LICENSE/NOTICE das pastas piano e vendor. A distribuição não contém capturas de análise, testes, node_modules, histórico de chats ou arquivos temporários do desenvolvimento.
