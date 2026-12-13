# Fontes locais do MyGuitar

Todos os arquivos WOFF2 são servidos pela própria aplicação. O aplicativo não consulta serviços externos de fontes.

- `ibm-plex-sans-400.woff2`: arquivo variável IBM Plex Sans, eixo `wght` 100–700, preservado da distribuição local anterior; utilizado na marca. O nome do arquivo não descreve seu intervalo real.
- `ibm-plex-mono-400.woff2` e `ibm-plex-mono-500.woff2`: arquivos estáticos, para tablatura, teclas e código. [Projeto IBM Plex](https://github.com/IBM/plex). Licença: `IBM-Plex-OFL.txt`.
- `source-sans-3-variable.woff2`: arquivo oficial completo, sem alterações, eixo `wght` 200–900, 170.188 bytes. [Origem oficial](https://raw.githubusercontent.com/adobe-fonts/source-sans/release/WOFF2/VF/SourceSans3VF-Upright.ttf.woff2). Copyright Adobe; licença `Source-Sans-OFL.txt`. SHA-256: `5f16566f7a40d39b339ad26be151fa5a1ab1f0c2574c7a2e619765584a1acbd8`.
- `myguitar-music-symbols.woff2`: derivação renomeada de [Noto Music](https://github.com/google/fonts/tree/main/ofl/notomusic), sob a licença `Noto-Music-OFL.txt`. Contém somente U+266D, U+266E e U+266F. As curvas e larguras foram preservadas; cada glifo foi transladado verticalmente para que o centro dos limites fique em 330 unidades de uma em de 1000, adequado ao texto de acordes. As métricas `hhea` acompanham Source Sans 3. Os nomes internos foram alterados para MyGuitar Music Symbols. Não se apresenta como distribuição oficial do Noto. Arquivo de 2.840 bytes; SHA-256: `fc2e78f3d2aa54ca54598e2ce8f723170d756725601af663f2a718b7d9491f01`.

Os três acidentes usam `unicode-range`, complementando a família proporcional e a monoespaçada. O arquivo não é uma fonte completa de partitura. A notação e os diagramas do instrumento continuam usando seus mecanismos existentes.

Inventário das tabelas e cobertura em `analise/auditoria-fontes-myguitar.json`; decisões e validação em `docs/TIPOGRAFIA-MYGUITAR.md` no projeto.
