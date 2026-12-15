# Stephanie Jewelry — Plano de implementação

> **Para executores:** use superpowers:subagent-driven-development (recomendado) ou superpowers:executing-plans. Passos usam checkbox (`- [ ]`). **Parar e pedir revisão ao fim de cada etapa (1 a 5).**

**Objetivo:** loja Next.js ligada à Shopify (Storefront API), com dados de exemplo quando não há credenciais.

**Arquitetura:** páginas só falam com `lib/shop` (adaptador). `lib/shop` escolhe Shopify ou `data/sample-products.ts` pela presença das variáveis de ambiente. Tipos próprios iguais nos dois modos.

**Stack:** Next.js (App Router), TypeScript, Tailwind, `next/font`, `next/image`, Vitest.

**Spec:** `docs/superpowers/specs/2026-12-14-stephanie-jewelry-design.md`

## Restrições globais
- Cores: creme `#f7f2ea`, bege `#ece2d1`, preto `#171412`, dourado `#a9813f`. Títulos Cormorant Garamond, texto Jost.
- Mobile-first. Preços em US$. Imagens JPG/WebP. Sem GSAP.
- Nenhuma chave no código; só `.env.local` e `.env.example` sem valores.
- Textos em PT-BR na interface do dono, avisos da loja em inglês como na spec ("We ship nationwide", "We accept Venmo", "GOD BLESS YOU").
- Não inventar textos de política nem preço do piercing fake ("preço a confirmar"); aviso de prazo das joias finas marcado "a confirmar".
- Commits sem menção a Claude/Anthropic.
- Um só seletor de país/moeda; acentos corretos; esgotado fora dos destaques.

## Foco de revisão (sem tarefa própria na spec)
1. Produto sem imagem ou com preço 0: card não quebra, mostra placeholder.
2. Filtro de preço com min > max ou valores não numéricos na URL: ignora e não dá erro.
3. Busca vazia ou só com espaços: mostra todos ou orientação, sem erro.
4. Handle de coleção/produto inexistente: página 404, não erro 500.
5. Carrinho com item que ficou esgotado: bloqueia o checkout e avisa.

## Imagens
Fonte: `C:\Users\okiss\Downloads\instagram\stephaniejewelry` (89 JPG e 52 MP4, ~312 MB). Só leitura: nunca alterar a pasta original. Na etapa 2, copiar as fotos escolhidas para `public/media/` convertidas para WebP (largura máx. 1200 px) e usar nos dados de exemplo e no banner. Vídeos ficam de fora do v1 (peso). São fotos do Instagram, não fotos de catálogo: os nomes e preços dos produtos continuam sendo de exemplo até a Shopify.

## Estrutura de arquivos
- `src/lib/shop/types.ts` tipos; `index.ts` adaptador; `sample.ts` modo exemplo; `shopify.ts` modo Storefront; `query.ts` filtro/ordenação.
- `src/data/sample-products.ts`, `src/data/menu.ts`, `src/data/site.ts` (avisos, pagamentos, textos).
- `src/components/` Logo, Header, Announcement, Footer, ProductCard, ProductGrid, Filters, CartProvider.
- `src/app/` rotas da spec.

---

## Etapa 1 — Layout e tema

### Tarefa 1: Projeto, tema e layout base
**Arquivos:** criar `package.json`, `tailwind` config, `src/app/layout.tsx`, `src/app/globals.css`, `src/components/{Logo,Announcement,Header,Footer}.tsx`, `src/data/{menu,site}.ts`, `.env.example`.
**Produz:** `menu: {label:string; handle:string}[]`; `<Logo />` (único arquivo do logo, provisório: texto serifado + coroa SVG).
- [ ] Criar o app na pasta atual (`create-next-app`, TS, Tailwind, App Router, `src/`), preservando `.specify`, `.claude` e `docs`.
- [ ] Tokens de cor e fontes (`next/font`: Cormorant Garamond, Jost) no tema.
- [ ] Teste `menu.test.ts`: sem rótulos nem handles duplicados; contém "Anéis"; 17 itens.
- [ ] Implementar `menu.ts` com a lista da spec e rodar o teste (esperado: PASS).
- [ ] Avisos, cabeçalho (menu mobile, busca, carrinho, seletor único país/moeda), rodapé.
- [ ] Verificar: `npm run build` sem erro; abrir em 390 px e 820 px.
- [ ] Commit. **PARAR para revisão da etapa 1.**

## Etapa 2 — Página inicial com dados de exemplo

### Tarefa 2: Tipos, dados de exemplo e adaptador
**Arquivos:** `src/lib/shop/{types,sample,query,index}.ts`, `src/data/sample-products.ts`, testes `src/lib/shop/*.test.ts`.
**Produz:**
- `type Product = {id;handle;title;description;images:{url;alt}[];price:number;currency:'USD';available:boolean;collections:string[];variants:Variant[];priceNote?:string}`
- `getProducts(opts?:{collection?:string;query?:string}): Promise<Product[]>`, `getProduct(handle): Promise<Product|null>`, `getFeatured(kind:'new'|'best'|'mens-chains'|'fake-piercing'): Promise<Product[]>`
- `applyQuery(products, {available?:boolean;min?:number;max?:number;sort?:'price-asc'|'price-desc'|'new'}): Product[]`
- [ ] Testes: `applyQuery` filtra por disponibilidade e preço, ordena, ignora min>max e valores inválidos; `getFeatured` nunca devolve esgotado; produto sem imagem recebe placeholder.
- [ ] Rodar (esperado: FAIL), implementar, rodar (esperado: PASS).
- [ ] Dados de exemplo com os produtos e preços da spec (anéis 5/10/15/20, riviera 40, correntes 20 e 30, creme ameixa negra 35, piercing fake `priceNote:"preço a confirmar"`), incluindo ao menos um esgotado.
- [ ] `index.ts` escolhe o modo pelas variáveis `SHOPIFY_STORE_DOMAIN` e `SHOPIFY_STOREFRONT_TOKEN`.
- [ ] Commit.

### Tarefa 3: Página inicial
**Arquivos:** `src/app/page.tsx`, `src/components/{Hero,CategoryGrid,ProductCard,ProductGrid,PaymentStrip,Story,NewsletterForm}.tsx`.
**Consome:** `getFeatured`, `menu`. 
- [ ] Seções na ordem da spec; banner com grade editorial (não vídeo); card com selo "Esgotado".
- [ ] Newsletter: formulário com rótulo e validação de e-mail; sem envio real nesta etapa (rótulo "a ligar à Shopify").
- [ ] Verificar: build, 390 px e 820 px, nenhum esgotado nos destaques.
- [ ] Commit. **PARAR para revisão da etapa 2.**

## Etapa 3 — Coleção e produto

### Tarefa 4: Coleção
**Arquivos:** `src/app/collections/[handle]/page.tsx`, `src/components/Filters.tsx`.
- [ ] Filtros e ordenação por `searchParams` usando `applyQuery`; "Ver tudo" = handle `all`; handle inexistente → `notFound()`.
- [ ] Teste de integração leve: página com `?available=1&min=10&sort=price-asc`.
- [ ] Commit.

### Tarefa 5: Produto
**Arquivos:** `src/app/products/[handle]/page.tsx`, `src/components/{Gallery,VariantPicker}.tsx`.
- [ ] Galeria, preço (ou "preço a confirmar"), variantes, botão "Adicionar" desativado quando esgotado, `notFound()` se não existir.
- [ ] Commit. **PARAR para revisão da etapa 3.**

## Etapa 4 — Carrinho e Storefront API

### Tarefa 6: Carrinho
**Arquivos:** `src/components/CartProvider.tsx`, `src/app/cart/page.tsx`, testes do reducer.
**Produz:** `useCart(): {items;add(variantId,qty);remove(id);total;checkoutUrl}`.
- [ ] Testes do reducer: somar, remover, quantidade mínima 1, item esgotado bloqueia checkout.
- [ ] Modo exemplo: carrinho em `localStorage` (com try/catch); checkout mostra aviso "modo exemplo".
- [ ] Commit.

### Tarefa 7: Storefront API
**Arquivos:** `src/lib/shop/shopify.ts`, `.env.example`.
- [ ] Cliente GraphQL com `fetch` (produtos, coleção, busca, páginas/políticas, Cart API); mapeia para os tipos de `types.ts`.
- [ ] Teste com `fetch` simulado: mapeamento de produto esgotado e de preço.
- [ ] Erro de rede/credencial inválida: mensagem clara, sem derrubar a página.
- [ ] Commit. **PARAR para revisão da etapa 4.** (Teste real só com credenciais da cliente.)

## Etapa 5 — Páginas, SEO, acessibilidade, celular

### Tarefa 8: Páginas restantes e busca
**Arquivos:** `src/app/pages/[slug]/page.tsx`, `src/app/search/page.tsx`, `src/data/site.ts`.
- [ ] Sobre nós com o texto da spec; Contato; Envio/Reembolso/Privacidade vêm da Shopify, no modo exemplo mostram aviso (sem texto inventado).
- [ ] Busca com query vazia tratada.
- [ ] Commit.

### Tarefa 9: SEO, acessibilidade e celular
- [ ] Metadados por página, `sitemap.ts`, `robots.ts`, JSON-LD de produto.
- [ ] Foco visível, contraste ≥ 4,5:1, `alt`, rótulos de formulário, navegação por teclado no menu.
- [ ] Testar em 360, 390 e 820 px; `npm run build` e testes passando.
- [ ] Commit. **PARAR para revisão final.**

## Auto-revisão
- Spec coberta: menu (T1), home (T3), coleção (T4), produto (T5), carrinho (T6), API (T7), páginas/busca (T8), SEO/a11y (T9), logo provisório (T1), esgotado (T2, T3, T5, T6).
- Tipos usados em todas as tarefas vêm de T2 (`Product`, `getFeatured`, `applyQuery`); `useCart` vem de T6.
