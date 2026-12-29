# Tributária no Preço

A versão 2 usa React, Vite e Tailwind CSS. Os arquivos do site para publicação são gerados em dist. O HTML de cada página já contém os textos, os links e os dados estruturados. Use um servidor HTTP para a prévia, pois o site usa módulos JavaScript e links a partir da raiz do domínio.

## Como abrir

Use Node.js 22.12 ou posterior e execute na pasta do projeto

```sh
npm ci
npm run dev
```

Para conferir a compilação final, execute npm run build e depois npm run preview. Abra o endereço mostrado pelo Vite. O arquivo index.html da raiz é a entrada do Vite. Não abra esse arquivo por duplo clique.

## Antes da campanha

- [ENDEREÇO DO SISTEMA] — preencha sistema em public/config.js com a URL HTTPS sem a barra final. O site acrescenta /criar-conta e /entrar. Até lá, o botão informa que o acesso está indisponível e oferece a calculadora.
- O telefone comercial está em public/config.js no campo whatsapp. O botão de contato do Contador abre uma mensagem pronta no WhatsApp.
- Os valores mensais do Básico e do Profissional estão em src/plans.js. O Contador tem preço sob consulta. Atualize também as perguntas frequentes e public/llms.txt ao mudar a oferta. Antes da campanha, valide os limites do teste sem cartão e sem prazo e os preços no sistema. Veja ESTRATEGIA.md.
- Os identificadores públicos ga4 e pixel são opcionais. Se estiverem vazios, a medição fica desligada. Não coloque chaves privadas em arquivos públicos. Os eventos clique_criar_conta e CliqueCriarConta medem a intenção de cadastro, com o campo posicao.
- A preferência de cookies pode ser alterada no rodapé. A origem da campanha é guardada no armazenamento da sessão e os parâmetros utm_* seguem para o cadastro. O cálculo acontece no navegador.
- Revise os termos e a privacidade com o responsável pelo negócio. Confira outra vez a [data de início da cobrança na Receita Federal](https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/dezembro/comunicado-conjunto-receita-federal-do-brasil-2013-rfb-e-comite-gestor-do-ibs-2013-cgibs) e acompanhe o referendo do STF. Se houver mudança, atualize a faixa em src/UI.jsx, a linha do tempo em src/App.jsx e o artigo em src/pages.json.
- A marca oficial do sistema está em public/logo.webp. O exemplo de notas e créditos usa valores fictícios e não consulta o Fisco. Verifique a ativação da conexão da CBS no sistema antes de anunciar a integração. A imagem public/compartilhar.webp é a capa criada para a nova versão. O comparativo usa exemplos ilustrativos.

## Publicação na Vercel

Importe a pasta de código ou conecte o repositório. Use o preset Vite, o comando npm run build e a saída dist. Na prévia, confira o cadastro e o login no domínio real do sistema. Abra com ?utm_source=teste&utm_medium=busca e confira o destino do cadastro depois de visitar o blog.

Configure www.tributarianopreco.com.br em Settings → Domains e redirecione o domínio sem www. Use os registros DNS indicados pela Vercel. Confirme que /robots.txt, /sitemap.xml, /compartilhar.webp e /blog/ abrem no domínio final. Envie https://www.tributarianopreco.com.br/sitemap.xml ao Google Search Console e ao Bing Webmaster Tools. O resumo llms.txt é complementar. Essas medidas não garantem posição ou citação em buscadores.

## Blog

Cadastre as páginas em src/pages.json. Use uma chave com o caminho completo, como /blog/meu-artigo/, e os campos title, description, type com valor BlogPosting e article com o HTML revisado do conteúdo, sem h1. Use apenas material confiável, pois o HTML é exibido diretamente. O blog e a compilação incluem a página automaticamente. Atualize public/sitemap.xml e, se pertinente, public/llms.txt.

## Produção da arte

As imagens public/percentual-440.webp, public/percentual-640.webp e public/percentual-896.webp são versões menores para telas com diferentes resoluções. A imagem public/percentual.webp foi criada com a ferramenta integrada de geração de imagens e otimizada para a web. O pedido usado foi

Use case: stylized-concept. A square high-end art-directed CGI hero photograph for a modern premium Brazilian financial software website. Entirely visual, no typography except one enormous sculptural % symbol. Bold and elemental. On a deep dark petroleum navy background (#00273c fading to almost black at the outer edges), an oversized floating three dimensional percent sign made of luminous translucent honey-gold optical glass, saturated golden yellow like #ffb700. Both dots are thick hollow bevelled rings, and the slash is one solid elongated rounded bar going from lower left up towards upper right. Float it in a playful 3/4 perspective, slightly turned to the right, visible thickness, crisp and perfectly legible. Manage reflections carefully: one side polished amber metallic with darker golden internal refractions, face glossy saturated yellow-gold with delicate brilliant strip light reflections and luminous caustics. Luxury product rendering. The entire % symbol is centered just above middle, occupies about 64% of the frame's width and 60% of its height. Background: one elegant swirling wave of dark blue optical glass that passes behind the symbol, with very fine cyan and golden reflected light along the rounded contours of this dimensional abstract flowing S-curve, mostly visible along bottom left and right of image. Two very small detached floating glossy spheres, one amber and one dark teal, orbit in the negative space. Atmospheric studio lighting and elegant specular glints, restrained cool blue rimlight, subtle depth of field. Clear hierarchy with % shape dominant. Leave edges dark to seamlessly blend into navy web page. No horizon, no floor. NO writing, numbers, money, coins, charts, cards, platform, textures, patterns, UI, dust or fireworks. Cinema 4D Octane render, 1:1.
