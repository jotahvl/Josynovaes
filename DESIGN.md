# DESIGN.md — Benchmark Visual e Sistema de Design do Projeto

> **Status:** Documento canônico de design do projeto.  
> **Regra obrigatória:** Toda página, componente e fluxo deste site deve seguir os tokens de cor, tipografia, espaçamento, grid e padrões definidos na **Parte 2** deste documento.

---

## Contexto e Direção do Projeto

- **Marca / Anfitriã:** **Jôsy Novaes** — locação direta de temporada em **Praia Grande (SP)**, com gestão própria (sem modelo marketplace multi-vendedor) e atendimento direto via WhatsApp **`(11) 98732-2078`**.
- **Posicionamento visual:** **Acolhedor e moderno** — luminoso, humano, confiável e confortável para **famílias e grupos**.
- **Bairros e escala do portfólio:** **Portfólio médio (6 a 15 imóveis)**, iniciando com **6 imóveis em Praia Grande (SP)** nos bairros **Aviação** (2 apartamentos), **Tupi** (1 apartamento), **Caiçara** (1 casa) e **Guilhermina** (1 kitão e 1 kitnet frente-mar) — vitrine curada com filtros simples e objetivos (datas, hóspedes, bairro/perfil), evitando a densidade visual e o ruído de portais com milhares de anúncios.
- **Diferencial frente a OTAs (Airbnb/Booking):** Transparência de tarifas, contato direto com quem cuida dos imóveis (inclusive via WhatsApp `(11) 98732-2078`), clareza na distribuição de quartos/camas para famílias e informações práticas reais sobre distância até a praia.

---

## Parte 1 — Análise das 10 Referências Reais

Todas as análises abaixo foram feitas a partir de capturas em desktop (`1440px`, acima da dobra estendida até `1800px` de altura) e inspeção dos estilos computados reais de cada página.

| # | Referência | Região / Foco | Destaque Principal | Screenshot |
| :--- | :--- | :--- | :--- | :--- |
| 01 | **The Boutique Collection** | Austrália · Casas e aptos costeiros | Paleta areia + verde-mar e pílulas de estilo | [01-the-boutique-collection.png](docs/references/01-the-boutique-collection.png) |
| 02 | **Cocar Trancoso** | Brasil (BA) · 7 casas de praia | Portfólio médio real com cards e specs claras | [02-cocar-trancoso.png](docs/references/02-cocar-trancoso.png) |
| 03 | **Cornish Gems** | Reino Unido · Litoral da Cornualha | Fundo concha quente `#fdf8f5` e busca enxuta | [03-cornish-gems.png](docs/references/03-cornish-gems.png) |
| 04 | **Boutique Retreats** | Reino Unido · Casas de praia e campo | Minimalismo calcário e barra de 5 filtros | [04-boutique-retreats.png](docs/references/04-boutique-retreats.png) |
| 05 | **Unique Homestays** | Reino Unido · Casas autorais | Hierarquia editorial e grid de 3 colunas | [05-unique-homestays.png](docs/references/05-unique-homestays.png) |
| 06 | **Mahnai** | Brasil · Litoral e serra | Hero pé na areia + coleções + 4 pilares | [06-mahnai.png](docs/references/06-mahnai.png) |
| 07 | **Aspects Holidays** | Reino Unido · Litoral para famílias | Clima amigável, turquesa + textura areia | [07-aspects-holidays.png](docs/references/07-aspects-holidays.png) |
| 08 | **Blue Views** | África do Sul · Apartamentos de praia | Foco em coberturas/aptos e confiança direta | [08-blue-views.png](docs/references/08-blue-views.png) |
| 09 | **Matueté Villas** | Brasil · Villas de temporada | Faixa de filtros areia + bloco de confiança | [09-matuete-villas.png](docs/references/09-matuete-villas.png) |
| 10 | **SOUL of Gerringong** | Austrália · Coleção costeira própria | Gestão de múltiplas unidades + planta de acesso | [10-soul-of-gerringong.png](docs/references/10-soul-of-gerringong.png) |

---

### 01. The Boutique Collection
**URL:** https://www.theboutiquecollection.com.au/

![The Boutique Collection](docs/references/01-the-boutique-collection.png)

- **Layout:** Cabeçalho escuro e enxuto com logo centralizada e navegação dividida; hero fotográfico aéreo costeiro com barra de busca branca flutuante centralizada (`Where to?`, `Check in / out`, `Guests`, botão de lupa); logo abaixo, grade de 3 destinos costeiros em cards clicáveis (`12px` de raio), seguida de seção dedicada aos imóveis em destaque com 4 pílulas de categoria (`Scenic Retreats`, `Tropical Luxury`, `Poolside Paradise`, `Beach Escapes`) acima de um grid de 2 colunas.
- **Tipografia:** `Cabin` como fonte principal (corpo `16px / 24px`, peso `400`; H1 `55.2px / 66.24px`, peso `700`; H2 `28px / 39.2px`, peso `700`; navegação `14.42px`, peso `700`), apoiada por `DM Sans` e `Libre Baskerville` na biblioteca visual. A escolha de um tom espresso (`#423225`) para textos dá calor humano imediato.
- **Cores:** Cabeçalho verde-mar profundo (`#00342f`), botão de ação esmeralda (`#07635a`), alternância suave de fundos quentes (`#f6f4ee`, `#fffdfa`, `#ede4cc`, `#ffffff`), tinta principal café (`#423225`), apoios em azul-ardósia (`#516d7c`) e argila (`#907c78`).
- **Espaçamento:** Contêineres de `1280px` (e `992px` em blocos editoriais), `padding` vertical generoso de `80px` nas seções, `gap` de `20px` nos cards de destino e filtros, `16px` no grid de imóveis.
- **O que adotar no nosso site:** A combinação de **fundo creme/areia com tinta marrom-café e verde-mar profundo**, além dos **botões-pílula por estilo de estadia** para filtrar um portfólio médio sem parecer formulário burocrático.

---

### 02. Cocar Trancoso
**URL:** https://www.cocartrancoso.com/

![Cocar Trancoso](docs/references/02-cocar-trancoso.png)

- **Layout:** Cabeçalho transparente sobre foto de pôr do sol em casa de praia; barra de busca centralizada sobre a imagem com abas (`Disponibilidade`, `Buscar pelo código`, `Minha Reserva`); imediatamente abaixo da dobra, a vitrine direta (`Acomodações`) apresenta todo o portfólio enxuto (7 casas) em **grid de 4 colunas** — cada card exibe foto, título descritivo, local, quartos, banheiros, capacidade de hóspedes, tarifa inicial (`A partir de R$ .../noite`) e botão `Detalhes` — seguida por seção de `Comentários` com 5 estrelas e botão flutuante de WhatsApp.
- **Tipografia:** `Roboto` em escala direta e objetiva (corpo `14px / 20px`, peso `400`, `#333333`; H1 `36px / 39.6px`, peso `700`; H2 `30px / 33px`, peso `700` em `#8d573f`; botão `18px`).
- **Cores:** Branco puro (`#ffffff`) nos cards e corpo, faixa neutra (`#e7e7e7`) na área de avaliações, acento terracota-madeira (`#8d573f`) no botão de busca e nos títulos/ícones de capacidade, grafite (`#333333`) no texto e verde WhatsApp (`#5cb85c` / `#008000`) apenas no atalho flutuante.
- **Espaçamento:** Contêiner de `1140px`, cabeçalho de `100px`, espaçamento compacto entre os cards que permite visualizar 4 propriedades por linha no desktop.
- **O que adotar no nosso site:** É o **gêmeo estrutural brasileiro** do nosso projeto: mostrar o portfólio completo logo após o hero, com **quartos, banheiros, hóspedes e diária inicial visíveis direto no card**, além de depoimentos reais de hóspedes logo abaixo.

---

### 03. Cornish Gems
**URL:** https://www.cornishgems.com/

![Cornish Gems](docs/references/03-cornish-gems.png)

- **Layout:** Cabeçalho branco fixo e enxuto (`80px`), seguido por faixa horizontal de busca contínua (`Destination/Property`, `Check-in / Check-out`, `Guests`, `BOOK NOW`) logo acima do hero litorâneo; abaixo da imagem, texto editorial dividido em **2 colunas equilibradas** apresentando o propósito da marca, diferenciais regionais e contato humano por telefone.
- **Tipografia:** `Montserrat` como base principal (corpo `16px / 24px`; H1 `36px / 40px`, peso `300`, `#454545`; H3 `24px / 32px`, peso `300`; links de menu `15px`), combinada com `Optima` (`letter-spacing: 1.6px`) em subtítulos editoriais. Pesos leves (`300`) deixam o visual arejado mesmo sem excesso de ornamentos.
- **Cores:** Fundo geral concha/areia muito clara (`#fdf8f5`), cabeçalho e inputs em branco (`#ffffff`), grafite suave (`#454545`) tanto nos textos quanto no botão `BOOK NOW`, névoa azul-mar (`#88a5ad`) nos destaques costeiros e cinza suave (`#f9f9f9`) em blocos internos.
- **Espaçamento:** `gap` de `32px` entre colunas de texto, `padding` vertical de `40px` nos blocos intermediários e bastante ar em volta do título principal.
- **O que adotar no nosso site:** A **faixa fina de busca acoplada abaixo do cabeçalho** (que não tampa a fotografia do hero) e o uso do **fundo `#fdf8f5`** para suavizar o branco de tela.

---

### 04. Boutique Retreats
**URL:** https://www.boutique-retreats.co.uk/

![Boutique Retreats](docs/references/04-boutique-retreats.png)

- **Layout:** Cabeçalho branco amplo e leve (`112px`) com logo à esquerda e ícones sutis de favoritos/conta à direita; foto hero full-bleed de interior acolhedor com legenda editorial discreta; na dobra seguinte, faixa integrada com horário de atendimento e telefone + **barra horizontal de 5 seletores simples** (`Sleeps`, `For`, `Between/And`, `Where`, `Dogs`, `Search`), seguida por selos de premiação e apresentação centralizada da curadoria.
- **Tipografia:** `Tenor Sans` nos destaques, menus (`14px`, `letter-spacing: 1.29px`, `#87837f`) e botões (`18px`), combinada com `Jost` no corpo (`18px / 28px`, peso `400`) e nos títulos de imóveis (`36px / 38px`, peso `200`, `#433d3d`). Excelente legibilidade e ritmo calmo.
- **Cores:** Base branca (`#ffffff`) alternando com faixas calcário/linho (`#f5f1ef`) e areia-taupe (`#e3dfdc`), cinza quente (`#87837f`) em botões e links, pedra (`#9f9589`) nos subtítulos e carvão quente (`#433d3d`) nos cabeçalhos.
- **Espaçamento:** Contêiner largo (`1320px`), `padding` vertical generoso (`100px` acima e abaixo da seção de imóveis em destaque), divisórias finas mantendo cada bloco respirando.
- **O que adotar no nosso site:** A **separação limpa entre fotografia hero e barra de filtros** (mantendo a foto livre) e os **filtros práticos orientados a grupos e famílias** (número de pessoas, datas e aceita pet).

---

### 05. Unique Homestays
**URL:** https://www.uniquehomestays.com/

![Unique Homestays](docs/references/05-unique-homestays.png)

- **Layout:** Cabeçalho clássico centralizado com telefone visível no canto superior direito; foto hero **emoldurada por margens brancas laterais** (em vez de colar nas bordas da tela), com manchete central e barra branca de busca na base da foto (`Add destination`, `Add dates`, `Add guests / pets`, `SHOW HOMESTAYS`); parágrafo de manifesto centralizado e vitrine `LATEST ARRIVALS` em **3 colunas** sobre faixa cinza-pedra, trazendo foto, título, localização em caixa alta, descrição curta e link `VIEW PROPERTY DETAILS`.
- **Tipografia:** Contraste clássico e muito legível entre `BrandonGrotesqueMedium` nos rótulos, títulos de seção (`15px / 27px`, `letter-spacing: 1.2px`) e nomes das casas (`18px / 21px`) e `EBGaramondRegular` (`16px`) nos textos corridos e descrições.
- **Cores:** Paleta minimalista de alto foco fotográfico: branco (`#ffffff`), cinza-pedra suave (`#e5e5e7`) para destacar o bloco de imóveis, tinta grafite profunda (`#2b2b2d`) e cinzas de apoio (`#666666`, `#767676`).
- **Espaçamento:** Margens laterais generosas criando efeito de revista impressa, alinhamento preciso de texto dentro das colunas e hierarquia limpa nos cards sem excesso de ícones ou badges.
- **O que adotar no nosso site:** O **grid de 3 colunas** (ideal para 6 a 15 imóveis) e o **contraste entre títulos objetivos em sans/display e descrições fluidas**, mantendo os cards limpos e fáceis de escanear.

---

### 06. Mahnai
**URL:** https://mahnai.com/

![Mahnai](docs/references/06-mahnai.png)

- **Layout:** Cabeçalho transparente (`100px`) sobre foto panorâmica de casa pé na areia (`Casa Preá | Praia do Preá`) com botão central `Visitar`; logo abaixo do hero, barra horizontal compacta de busca (`Check-in e checkout`, `Hóspedes`, `Cidade`, `Procurar`); em seguida, **grade 3x2 de coleções por perfil** (`Piscinas de Tirar o Fôlego`, `Pé na Areia`, `Refúgios na Serra`, etc.) e seção `Nossos Serviços` em **4 colunas** explicando curadoria, segurança na reserva online e concierge.
- **Tipografia:** `Montserrat` em família única com contraste por peso (`200`, `300`, `400`, `500`, `700`): corpo `14px / 20px` (`#333333`), título do imóvel destaque em `30px` peso `700`, rótulos das coleções em `18px` peso `300` em caixa alta.
- **Cores:** Fundo branco (`#ffffff`), superfícies neutras (`#eeeeee`, `#f3f3f3`), acento coral-terracota rosado (`#d88c8a`) nos botões primários e ícones lineares, bronze-areia (`#7f6449`) e grafite (`#333333`).
- **Espaçamento:** Contêiner `1140px–1170px`, grade bem encaixada entre blocos fotográficos e área de serviços com bastante espaço em branco sob os ícones.
- **O que adotar no nosso site:** A **coleção visual por atributo desejado** (ex.: `Pé na Areia`, `Com Piscina`, `Para Grupos`) e o bloco de **4 pilares de confiança da reserva direta** em português claro.

---

### 07. Aspects Holidays
**URL:** https://www.aspects-holidays.co.uk/

![Aspects Holidays](docs/references/07-aspects-holidays.png)

- **Layout:** Barra superior azul-marinho para recado sazonal, cabeçalho turquesa (`201px`) com telefone, horário de atendimento e links claros; hero fotográfico luminoso de sala voltada para o mar; faixa texturizada em tom areia contendo barra horizontal de 5 filtros amigáveis (`Sleeps`, `Duration`, `When`, `Cornwall`, `Dogs?`, `View properties`); bloco humano de duas colunas apresentando os coordenadores locais ao lado de ilustração leve; e carrossel/grade de imóveis em destaque em 3 colunas.
- **Tipografia:** `ChevinPro` (sans humanista arredondada: links `16px` peso `700`, subtítulos de região `20px / 30px`, CTA `14px`) pareada com a manuscrita `DearJoe` (`60px` no hero e títulos de seção) e corpo em marrom-cacau (`#604644`). Transmite hospitalidade familiar imediata.
- **Cores:** Turquesa-mar (`#5dbdcb`) no cabeçalho e destaques, azul oceano profundo (`#2c5f7a`) no topo, papel/areia quente (`#f7f3f0`) nos fundos de seção e cards, marrom-cacau (`#604644`) para texto e coral (`#ca695c`) para acentos pontuais.
- **Espaçamento:** Contêineres de `1200px` (`96%` em telas menores) com respiro vertical de `60px` a `80px` entre seções.
- **O que adotar no nosso site:** O **tom acolhedor para famílias**, evitando frieza corporativa — mostrar atendimento humano real e manter a paleta equilibrada entre **azul/verde-mar fresco e areia quente**.

---

### 08. Blue Views
**URL:** https://blueviews.com/

![Blue Views](docs/references/08-blue-views.png)

- **Layout:** Barra de navegação branca limpa e baixa (`40px` na faixa útil do menu) com botão coral `BOOK NOW` destacado no canto direito; slider fotográfico full-width mostrando terraço com piscina frente-mar; abaixo, faixa branca respirada com manchete assimétrica em 2 colunas (`BEACHFRONT PENTHOUSE APARTMENTS WITH POOL` à esquerda | `EST. 1997` à direita), seguida por segundo slider amplo mostrando a integração sala-varanda dos apartamentos; selo de avaliação no topo e widget direto (`Melhor preço aqui! Atendimento 24h`) no canto inferior direito.
- **Tipografia:** `Proximanova` em peso leve `300` para títulos em caixa alta (`35px / 35px`) e `400` para navegação (`16px`), com `Muli` (`20px`, peso `300`, `border-radius: 4px`, `padding: 15px 30px`) no botão principal e fonte de sistema no corpo (`16px / 24px`).
- **Cores:** Branco puro (`#ffffff`) como canvas único, texto preto (`#000000`) aliviado pelos pesos leves e amplas margens, e coral vivo (`#fd304f`) exclusivo para o botão de reserva.
- **Espaçamento:** Contêineres de `1140px` a `1400px`, com grande margem branca ao redor do bloco tipográfico intermediário, deixando as fotos das varandas e piscinas respirarem.
- **O que adotar no nosso site:** Referência direta para **apartamentos e coberturas de praia** — valorizar fotos amplas de **varanda integrada, vista mar e áreas comuns**, além de reforçar logo na primeira tela o selo de **melhor tarifa direta**.

---

### 09. Matueté Villas
**URL:** https://www.matuetevillas.com/

![Matueté Villas](docs/references/09-matuete-villas.png)

- **Layout:** Cabeçalho estruturado (`111px`) com e-mail direto, redes e seletor de idioma no topo e menu institucional abaixo; hero aéreo com faixa escura translúcida garantindo leitura da proposta de valor centralizada; faixa de largura total em cor areia contendo **formulário de busca 2x2** (`O que está buscando?`, `Quartos`, `Tipos de Casa`, `Localização`) com botões `Apagar` e `Pesquisar`; logo abaixo, bloco contido de alto contraste (`Por que a Matueté Villas?`) com **4 pilares ilustrados por ícones lineares**.
- **Tipografia:** `Georgia` (serifa clássica no H1 `30px / 60px`, `letter-spacing: 2px` e no título de confiança `40px`) combinada com `Apercu` nos botões (`17px`) e tipografia sans de sistema no corpo (`17px / 28px`, `#212529`).
- **Cores:** Fundo branco (`#ffffff`) com faixa neutra (`#e7e7e7`), faixa de filtros em areia dourada (`#c19e81` / `#cda78a`), bloco de autoridade em azul-marinho profundo (`#01304e`), botões primários em verde-água (`#5ac4b1` / `#2fd69c`) e acentos azuis (`#4775b9`, `#55b4a3`).
- **Espaçamento:** Contêineres consistentes de `1200px`, seção de filtros com `padding` equilibrado e bom recuo interno ao redor da caixa escura de diferenciais.
- **O que adotar no nosso site:** A **seção dedicada de "Por que reservar conosco"** em fundo escuro contrastante, quebrando a monotonia de páginas inteiras claras e respondendo às objeções de quem cogita fechar fora do Airbnb.

---

### 10. SOUL of Gerringong
**URL:** https://soulofgerringong.com.au/

![SOUL of Gerringong](docs/references/10-soul-of-gerringong.png)

- **Layout:** Cabeçalho branco centralizado (`140px`) com logo em selo circular ao meio e botão reto `BOOK NOW` à direita; hero full-bleed ao entardecer com casa costeira e araucárias/palmeiras; abaixo, seção em **2 colunas** contrastando frase manuscrita + botão `BOOK NOW` à esquerda com **planta arquitetônica esquemática** do conjunto à direita (mostrando a posição de cada unidade e o caminho `"THRU TO BEACH"`).
- **Tipografia:** `arboria medium` em caixa alta bem espaçada para cabeçalhos (`27px / 27px`, `letter-spacing: 4px`) e menu (`13px`, `letter-spacing: 1.3px`), `futura pt book` no corpo (`15px / 27.45px`) e `Northwell` na assinatura manuscrita.
- **Cores:** Paleta puramente monocromática (`#ffffff`, `#f7f7f7`, `#000000`, `#7a7a7a`, `#595959`), deixando 100% da cor quente por conta da fotografia solar.
- **Espaçamento:** Contêineres de `1200px` a `1300px` com blocos largos e muito respiro lateral ao redor do desenho arquitetônico.
- **O que adotar no nosso site:** A ideia genial da **planta / mapa esquemático simples** mostrando a disposição dos imóveis ou quartos e a **rota real até a praia** — ótimo recurso para famílias e grupos avaliarem proximidade e privacidade antes de reservar.

---

### Padrões em Comum (Síntese do Benchmark)

1. **Superfícies quentes em vez de branco clínico:** Os sites mais acolhedores (`The Boutique Collection`, `Cornish Gems`, `Boutique Retreats`, `Aspects Holidays`) usam fundos areia/linho (`#f6f4ee`, `#fdf8f5`, `#f5f1ef`, `#f7f3f0`) e tintas café/grafite suave (`#423225`, `#454545`, `#604644`) no lugar de branco puro com preto `#000000`.
2. **Filtros enxutos adequados ao tamanho do portfólio:** Em portfólios curados de 4 a 15 propriedades (`Cocar Trancoso`, `Boutique Retreats`, `Mahnai`), a busca tem no máximo **3 a 5 campos** (datas, hóspedes, região/quartos ou perfil) — nunca dezenas de filtros de marketplace.
3. **Cards objetivos voltados à decisão rápida:** Os melhores cards mostram fotografia limpa em primeiro plano, título + bairro/praia, **capacidade de hóspedes, quartos e banheiros** de forma imediata e tarifa clara (`A partir de R$ .../noite`).
4. **Bloco explícito de confiança para reserva direta:** Quase todas as referências reforçam **por que reservar direto** (melhor tarifa, atendimento local, telefone/WhatsApp visível, imóveis vistoriados, avaliações reais de hóspedes).
5. **Alternância rítmica de fundo e respiro vertical:** Seções alternam entre fundo claro, faixa areia suave e um bloco escuro de autoridade/rodapé, com `60px` a `100px` de respiro vertical e largura máxima entre `1140px` e `1320px`.
6. **Personalidade local na tipografia:** Pareamento recorrente entre uma **fonte display/serifa expressiva** (nos títulos e nomes das casas) e uma **sans-serif limpa e geométrica/humanista** (na navegação, filtros, especificações e preços).

---

## Parte 2 — Sistema de Design Oficial do Projeto

> **Regra para desenvolvimento:** Todos os valores abaixo são obrigatórios em todas as páginas (`Home`, `Listagem / Imóveis`, `Detalhe do Imóvel`, `A Região / Praias`, `Sobre / Contato`). Não invente cores fora dos tokens nem misture fontes diferentes.

### 1. Princípios Visuais

1. **Identidade solar de Praia Grande sem clichês:** Paleta fiel ao catálogo oficial da Jôsy Novaes — creme areia, azul-marinho profundo, azul-oceano/ciano e toques controlados de amarelo solar — proibido usar iconografia náutica caricata (âncoras, timões, listras marinheiro) ou excesso de cores neon na interface.
2. **Fotografia como protagonista:** Espaços amplos, proporções consistentes e zero poluição sobre as fotos (sem múltiplos selos coloridos ou textos ilegíveis sobre áreas claras).
3. **Clareza para famílias e grupos:** Capacidade de hóspedes, distribuição de camas/quartos, distância real até a praia e valor da diária sempre visíveis sem precisar caçar em abas escondidas.
4. **Portfólio próprio, nunca marketplace:** Tom humano e direto de anfitrião/equipe local; filtros dimensionados para **6 a 15 imóveis** (máximo 4–5 controles simples).
5. **Contraste e conforto de leitura:** Todas as combinações de texto e botão respeitam no mínimo **WCAG AA (≥ 4,5:1)**.

---

### 2. Tokens de Cores

- **Origem da paleta:** Extraída diretamente do material oficial da marca (`Praia Grande Imoveis para Temporada.pdf`: `#012253`, `#024575`, `#01A4FD`, `#E2F8FD`, `#FDFBEC`, `#FDE98C`, `#FDBC04`).
- **Decisões de interface web e acessibilidade:**
  - O rosa-magenta da capa do PDF (`#FC0374` / `#FCA5D3`) é intencionalmente omitido da interface para manter o site mais limpo e moderno.
  - `#01A4FD` e `#FDBC04` **nunca** recebem texto branco (reprovam WCAG AA: `2,72:1` e `1,70:1`); usar sempre texto em `#012253` sobre essas cores (`5,70:1` e `9,13:1`).
  - O verde do ícone WhatsApp do PDF (`#01AB02`, `3,08:1` com branco) foi escurecido para `#15803D` (`5,02:1`) mantendo legibilidade WCAG AA.

Todos os contrastes abaixo foram validados matematicamente para uso em texto normal e elementos interativos:

| Token CSS | Hex | Papel / Uso Obrigatório | Contraste Verificado |
| :--- | :--- | :--- | :--- |
| `--color-bg-canvas` | `#FDFBEC` | Fundo principal das páginas (creme / areia clara do PDF) | Base |
| `--color-bg-surface` | `#FFFFFF` | Cards de imóveis, barra de busca, formulários e modais | Base elevada |
| `--color-bg-subtle` | `#F4EED8` | Faixas alternadas de seção (filtros, depoimentos) | Base secundária |
| `--color-bg-dark` | `#012253` | Bloco "Por que reservar direto" e Footer (azul-marinho profundo do PDF) | `#FDFBEC` sobre `#012253` = **14,90:1** · `#FFFFFF` = **15,50:1** |
| `--color-text-primary` | `#012253` | Títulos, nomes de imóveis, textos principais (azul-marinho do PDF) | Sobre `#FDFBEC` = **14,90:1** · Sobre `#FFFFFF` = **15,50:1** |
| `--color-text-secondary` | `#334A6B` | Descrições, parágrafos corridos, legendas de cards | Sobre `#FDFBEC` = **8,65:1** · Sobre `#FFFFFF` = **9,00:1** |
| `--color-text-muted` | `#4F6482` | Eyebrows, metadados, labels de formulário, placeholders | Sobre `#FDFBEC` = **5,80:1** · Sobre `#FFFFFF` = **6,04:1** |
| `--color-brand-primary` | `#024575` | Botões primários, links ativos, pílula selecionada (azul-oceano do PDF) | `#FFFFFF` sobre `#024575` = **9,95:1** · Sobre `#FDFBEC` = **9,56:1** |
| `--color-brand-primary-hover` | `#012253` | Estado `:hover` / `:active` do botão primário | `#FFFFFF` sobre `#012253` = **15,50:1** |
| `--color-brand-cyan` | `#01A4FD` | Acento ciano litorâneo do PDF (detalhes gráficos, foco, ícones sobre fundo escuro) | `#012253` sobre `#01A4FD` = **5,70:1** · `#01A4FD` sobre `#012253` = **5,70:1** *(nunca usar texto branco)* |
| `--color-brand-cyan-soft` | `#E2F8FD` | Fundo água-clara do PDF para badges costeiros (`Frente Mar`, `Pé na Areia`) e faixas leves | `#024575` sobre `#E2F8FD` = **9,04:1** · `#012253` = **14,08:1** |
| `--color-brand-sun` | `#FDBC04` | Amarelo solar do PDF (avaliações 5 estrelas, ícones solares, selos quentes) | `#012253` sobre `#FDBC04` = **9,13:1** · `#FDBC04` sobre `#012253` = **9,13:1** *(nunca usar texto branco)* |
| `--color-brand-sun-soft` | `#FDE98C` | Amarelo pincelada do PDF (destaques editoriais, badges `Destaque`/`Novo`, ícones claros no bloco escuro) | `#012253` sobre `#FDE98C` = **12,70:1** · `#FDE98C` sobre `#012253` = **12,70:1** |
| `--color-border-subtle` | `#E4DEC8` | Bordas de cards, divisórias de seções, linhas de tabela | — |
| `--color-border-strong` | `#7D92AD` | Bordas de inputs e controles interativos (`:focus-visible` com ring `--color-brand-cyan`) | Sobre `#FDFBEC` = **3,06:1** · Sobre `#FFFFFF` = **3,19:1** (WCAG UI) |
| `--color-whatsapp` | `#15803D` | Botão de atendimento direto via WhatsApp `(11) 98732-2078` | `#FFFFFF` sobre `#15803D` = **5,02:1** |
| `--color-success` | `#15803D` | Disponibilidade confirmada / mensagens de sucesso | Sobre `#FDFBEC` = **4,82:1** |
| `--color-warning` | `#8F5D00` | Avisos de estadia mínima / alta temporada (derivado do amarelo solar) | Sobre `#FDFBEC` = **5,41:1** |
| `--color-error` | `#C0323E` | Erros de validação e datas indisponíveis | Sobre `#FDFBEC` = **5,36:1** · `#FFFFFF` sobre `#C0323E` = **5,57:1** |

```css
:root {
  --color-bg-canvas: #FDFBEC;
  --color-bg-surface: #FFFFFF;
  --color-bg-subtle: #F4EED8;
  --color-bg-dark: #012253;

  --color-text-primary: #012253;
  --color-text-secondary: #334A6B;
  --color-text-muted: #4F6482;

  --color-brand-primary: #024575;
  --color-brand-primary-hover: #012253;
  --color-brand-cyan: #01A4FD;
  --color-brand-cyan-soft: #E2F8FD;
  --color-brand-sun: #FDBC04;
  --color-brand-sun-soft: #FDE98C;

  --color-border-subtle: #E4DEC8;
  --color-border-strong: #7D92AD;

  --color-whatsapp: #15803D;
  --color-success: #15803D;
  --color-warning: #8F5D00;
  --color-error: #C0323E;
}
```

---

### 3. Tipografia

Pareamento único em todo o site (Google Fonts, suporte completo a acentuação em português):

- **Display / Títulos (`--font-display`):** `'Fraunces', Georgia, serif` — serifa moderna orgânica e calorosa, ótima para evocar hospitalidade litorânea contemporânea nos títulos principais e nomes das casas/apartamentos.
- **Interface / Corpo (`--font-sans`):** `'Plus Jakarta Sans', system-ui, -apple-system, sans-serif` — sans-serif humanista e nítida, excelente para leitura de regras, comodidades, filtros, diárias e telas mobile.

| Nível / Token | Família | Desktop (Size / Line-Height) | Mobile (Size / Line-Height) | Weight | Letter-Spacing | Uso |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `Display / H1` | `--font-display` | `48px / 54px` (`3rem / 1.125`) | `34px / 40px` (`2.125rem / 1.18`) | `600` | `-0.02em` | Título principal do Hero e da página de Detalhe |
| `H2` | `--font-display` | `34px / 42px` (`2.125rem / 1.24`) | `26px / 32px` (`1.625rem / 1.23`) | `600` | `-0.015em` | Títulos de seção (`Nossos Imóveis`, `Por que reservar direto`) |
| `H3` | `--font-display` | `22px / 28px` (`1.375rem / 1.27`) | `20px / 26px` (`1.25rem / 1.3`) | `600` | `-0.01em` | Nome do imóvel no Card e subtítulos de blocos |
| `Body Large` | `--font-sans` | `18px / 29px` (`1.125rem / 1.6`) | `16px / 26px` (`1rem / 1.6`) | `400` | `0` | Subtítulo de hero e texto introdutório |
| `Body Base` | `--font-sans` | `16px / 26px` (`1rem / 1.625`) | `16px / 26px` (`1rem / 1.625`) | `400` | `0` | Descrições dos imóveis, regras da casa e depoimentos |
| `Body Small / Specs` | `--font-sans` | `14px / 21px` (`0.875rem / 1.5`) | `14px / 21px` (`0.875rem / 1.5`) | `500` | `0` | Hóspedes, quartos, distância da praia, botões, nav |
| `Eyebrow / Label` | `--font-sans` | `12px / 16px` (`0.75rem / 1.33`) | `12px / 16px` (`0.75rem / 1.33`) | `600` | `0.08em` | Bairro/praia em caixa alta (`AVIAÇÃO · APARTAMENTO`, `CAIÇARA · CASA`), badges |

- **Regra de largura de leitura:** Parágrafos narrativos nunca devem passar de **`65ch`** (`~680px` a `720px`) para preservar conforto visual.
- **Números alinhados:** Preços de diárias, totais de cotação e contadores devem usar `font-variant-numeric: tabular-nums`.

---

### 4. Espaçamento, Grid, Raios e Elevação

#### Escala de Espaçamento (Base 4px / 8px)
- `--space-1`: `4px` · `--space-2`: `8px` · `--space-3`: `12px` · `--space-4`: `16px`
- `--space-5`: `20px` · `--space-6`: `24px` · `--space-8`: `32px` · `--space-10`: `40px`
- `--space-12`: `48px` · `--space-16`: `64px` · `--space-20`: `80px` · `--space-24`: `96px`

#### Containers e Grid
- **Container padrão:** `max-width: 1280px`, centralizado, com `padding-inline: 20px` (mobile), `32px` (tablet `≥ 768px`) e `48px` (desktop `≥ 1200px`).
- **Container editorial / textos:** `max-width: 760px` (para guia da região, história do anfitrião, regras e FAQ).
- **Ritmo vertical entre seções:** `padding-block: 64px` no mobile e `88px`–`96px` no desktop.
- **Grid da Vitrine de Imóveis (6 a 15 unidades):**
  - Mobile (`< 640px`): `1 coluna`, `gap: 24px`
  - Tablet (`640px – 1023px`): `2 colunas`, `gap: 24px`
  - Desktop (`≥ 1024px`): `3 colunas`, `gap: 32px` *(fecha múltiplos exatos de 6, 9, 12 ou 15 imóveis sem deixar cards apertados como em 4 colunas).*

#### Raios de Borda e Sombras
- `--radius-sm`: `8px` (inputs, seletores, botões retangulares e badges)
- `--radius-md`: `12px` (cards de imóveis, miniaturas de galeria)
- `--radius-lg`: `16px` (hero emoldurado, barra de busca flutuante, card sticky de reserva)
- `--radius-pill`: `9999px` (chips de filtro e botão flutuante)
- **Sombras com base azul-marinho suave (sem preto puro):**
  - `--shadow-sm`: `0 2px 8px rgba(1, 34, 83, 0.06)` (cards em repouso)
  - `--shadow-md`: `0 10px 28px rgba(1, 34, 83, 0.10)` (hover de card e barra de busca flutuante)
  - `--shadow-lg`: `0 18px 44px rgba(1, 34, 83, 0.14)` (modais e card sticky de reserva)

---

### 5. Padrões de Componentes e Páginas

#### A. Header / Navegação
- Altura fixa enxuta: **`76px` no desktop** (`64px` no mobile), fundo `rgba(253, 251, 236, 0.94)` (`#FDFBEC`) com `backdrop-filter: blur(10px)` e borda inferior `1px solid var(--color-border-subtle)`.
- Estrutura em 3 pontos: Marca **Jôsy Novaes** à esquerda | **4 links no máximo** ao centro (`Imóveis`, `Praia Grande`, `Reserva Direta`, `Sobre`) | CTA primário à direita (`Falar no WhatsApp` ou `Ver Disponíveis`).
- Sem barra promocional empilhada acima do header e sem login obrigatório no topo.

#### B. Hero da Home
- Altura máxima contida: **`560px` a `640px` no desktop** (deixando o início da vitrine ou barra de filtros visível acima da dobra ou imediatamente abaixo).
- Foto real e luminosa de um imóvel/varanda/piscina de praia com gradiente de proteção sutil apenas atrás do texto (`linear-gradient(180deg, rgba(1, 34, 83, 0.22) 0%, rgba(1, 34, 83, 0.68) 100%)`).
- Conteúdo textual enxuto: H1 em `--font-display` (máx. 8–10 palavras), 1 linha de subtítulo situando **Praia Grande — SP** e **Barra de Busca Compacta** (`Check-in / Check-out` + `Hóspedes` + `Bairro ou Tipo` + botão `--color-brand-primary`).

#### C. Barra de Filtros Simples (6 a 15 imóveis)
- Posicionada logo acima do grid da vitrine em faixa limpa:
  - **Pílulas de filtro rápido** com rolagem horizontal no mobile: `Todos`, `Frente Mar`, `Apartamentos`, `Casa`, `Kitnets`.
  - **Seletor simples complementar:** bairro (`Aviação`, `Tupi`, `Caiçara`, `Guilhermina`) ou quantidade mínima de hóspedes.
  - **Contador transparente:** ex. `"Mostrando 6 de 6 imóveis disponíveis"`.

#### D. Card de Imóvel (Componente Central)
Cada card deve seguir exatamente esta ordem de cima para baixo, dentro de `--color-bg-surface` (`#FFFFFF`), `border: 1px solid var(--color-border-subtle)` e `border-radius: var(--radius-md)`:
1. **Foto principal (`aspect-ratio: 4 / 3`, `object-fit: cover`):** no máximo **1 badge discreto** no canto superior esquerdo: usar `--color-brand-cyan-soft` + `--color-brand-primary` (`Frente Mar`, `Pé na Areia`), ou `--color-brand-sun-soft` + `--color-text-primary` (`Destaque`, `Novo`), ou `#FFFFFF` translúcido com `--color-text-primary`.
2. **Eyebrow (`12px`, caixa alta, `--color-text-muted`):** Bairro + tipo (`AVIAÇÃO · APARTAMENTO`, `TUPI · APARTAMENTO`, `CAIÇARA · CASA` ou `GUILHERMINA · KITNET FRENTE MAR`).
3. **Título (`H3`, `--font-display`, `22px`, `--color-text-primary`):** Nome único e memorável da propriedade.
4. **Linha de especificações para famílias/grupos (`14px`, `--color-text-secondary`):** até 4 informações com ícones limpos de traço fino:
   - `Até X hóspedes` · `X quartos` · `X banheiros` · `Xm da praia`
5. **Rodapé do card (separado por `border-top: 1px solid var(--color-border-subtle)`):**
   - À esquerda: `A partir de` (12px muted) + **`R$ XXX` `/ noite`** (18px bold tabular).
   - À direita: botão/link secundário claro `Ver imóvel →`.

#### E. Bloco "Por que reservar direto com a gente"
- Fundo `--color-bg-dark` (`#012253`) com texto claro `#FDFBEC`, `padding-block: 72px–88px`.
- Título central + **3 ou 4 colunas** com ícones lineares em `--color-brand-sun-soft` (`#FDE98C`) ou `--color-brand-cyan-soft` (`#E2F8FD`):
  1. **Tarifa direta sem comissão de plataforma**
  2. **Imóveis próprios cuidados de perto**
  3. **Configuração pensada para famílias e grupos**
  4. **Atendimento ágil direto no WhatsApp**

#### F. Página de Detalhe do Imóvel
- **Topo:** Breadcrumb simples (`Início / Imóveis / Nome do Imóvel`), título em `H1`, localização + distância real da praia e link rápido de compartilhamento.
- **Galeria em mosaico:** `1 foto principal (60%)` + `4 fotos secundárias (40% em grid 2x2)` com botão `Ver todas as fotos`; no mobile, swipe limpo com contador (`1 / 12`).
- **Layout 2 colunas no desktop (`62%` conteúdo à esquerda / `38%` painel sticky à direita, `gap: 48px`):**
  - **Coluna esquerda:**
    1. Faixa de specs rápidas (Hóspedes, Quartos, Suítes/Banheiros, Vagas, Distância da praia).
    2. Descrição acolhedora do imóvel e da experiência.
    3. **Distribuição dos quartos e camas** (card por quarto listando cama de casal, solteiro, beliche, ar-condicionado — essencial para famílias decidirem rápido).
    4. Comodidades agrupadas por categoria (`Cozinha e Área Gourmet`, `Lazer e Praia`, `Família e Conforto`, `Trabalho / Wi-Fi`).
    5. Localização aproximada + distância a pé/carro até praia, mercado e farmácia.
    6. Regras da casa claras (check-in/out, política de pets, silêncio, voltagem).
  - **Coluna direita (Card Sticky de Reserva/Cotação):**
    - Preço base em destaque, seletor de datas (Check-in / Check-out) e número de hóspedes.
    - **Resumo transparente linha a linha** (Diárias × noites + taxa única de limpeza = Total estimado, destacando *"R$ 0 de taxa de serviço de marketplace"*).
    - Botão primário largo `--color-brand-primary` (`Solicitar Reserva` / `Reservar Agora`) + botão secundário `--color-whatsapp` (`Tirar dúvidas no WhatsApp` com nome do imóvel e datas).
- **Mobile:** Barra fixa inferior (`position: fixed; bottom: 0`) exibindo diária + botão `Ver datas / Reservar` com altura mínima de toque `48px`.

#### G. Footer
- Fundo `--color-bg-dark` (`#012253`) com texto claro `#FDFBEC`, 3 colunas no desktop:
  1. Identidade **Jôsy Novaes · Imóveis para Temporada em Praia Grande (SP)** + breve apresentação da anfitriã/gestora.
  2. Links rápidos (Todos os imóveis, Bairros atendidos em Praia Grande, Perguntas frequentes, Políticas).
  3. Canais diretos (**WhatsApp `(11) 98732-2078`**, E-mail, Instagram e horário real de resposta).

---

### 6. Regras de Fotografia e Microcopy (PT-BR)

- **Fotografia:** Priorizar luz natural diurna ou fim de tarde; evitar HDR exagerado ou lentes grande-angulares que distorcem o tamanho dos quartos. Mostrar varanda, cozinha equipada, área de lazer e quartos reais. Todas as fotos devem ter proporção consistente no grid (`4:3`) e carregamento otimizado (`WebP`/`AVIF` + `lazy loading` abaixo da dobra).
- **Microcopy:** Usar português direto, humano e transparente:
  - Prefira: *"A 120 metros da areia da Praia Grande"* em vez de *"Localização privilegiada"*.
  - Prefira: *"Sem taxa de intermediação — reserve direto com o proprietário"* em vez de *"Melhor preço garantido"*.
  - Prefira: *"Até 8 hóspedes · 3 quartos · 2 vagas"* em vez de códigos técnicos de imobiliária.

---

### 7. Checklist de Revisão e Anti-Padrões ("O que NÃO fazer")

#### Checklist antes de aprovar qualquer página nova
- [ ] Todas as cores vêm exclusivamente das CSS Custom Properties da Seção 2.
- [ ] Apenas `'Fraunces'` e `'Plus Jakarta Sans'` estão carregadas.
- [ ] Nenhum card possui mais de 1 badge sobre a foto ou mais de 4 specs na linha de resumo.
- [ ] Botões e áreas clicáveis no mobile têm no mínimo `44px × 44px` de área de toque.
- [ ] Existe um caminho claro para reserva ou contato direto no WhatsApp acima ou próximo da dobra.
- [ ] O contraste de todos os textos (incluindo sobre fotos) atinge no mínimo `4,5:1`.

#### Anti-Padrões Proibidos
- **Não** copiar layout superdensificado de marketplace (mapas dividindo metade da tela, dezenas de filtros laterais, carrosséis infinitos com 20 cards minúsculos).
- **Não** usar preto absoluto (`#000000`) nem o rosa-magenta da capa do PDF (`#FC0374`) na interface; manter a harmonia creme areia (`#FDFBEC`) + azul-marinho (`#012253`).
- **Não** aplicar texto branco sobre amarelo solar (`#FDBC04`) ou ciano vivo (`#01A4FD`) — usar sempre texto em azul-marinho (`#012253`) sobre essas cores.
- **Não** esconder preço até o fim do cadastro ou exibir taxas surpresa somente no último passo.
- **Não** abrir modais de newsletter ou banners intrusivos bloqueando a foto principal nos primeiros segundos de navegação.
- **Não** usar jargão imobiliário frio (*"excelente oportunidade"*, *"imóvel padrão A"*) nem ícones náuticos clichês.
