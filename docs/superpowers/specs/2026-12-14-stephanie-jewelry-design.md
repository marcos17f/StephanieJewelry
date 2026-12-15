# Stephanie Jewelry — Spec de design

Data: 14/12/2026 · Instagram: @stephaniejewelry · Status: aguardando revisão

## Objetivo
Loja online para a Stephanie Jewelry: bijuterias e joias em aço inox e banhadas (algumas à prova d'água), relógios, biquínis brasileiros (Anami) e cosméticos brasileiros. Cerca de 224 produtos, preços em US$. Produtos, estoque, preços e checkout vêm da Shopify (Storefront API).

## Fora de escopo
Painel administrativo próprio, contas de cliente próprias (Login leva à conta da Shopify), pagamentos fora do checkout da Shopify, textos de política inventados.

## Stack
Next.js (App Router), TypeScript, Tailwind, `next/font` (Cormorant Garamond e Jost), `next/image` (JPG/WebP). Sem GSAP: loja leve no celular.

## Dados (abordagem A: adaptador)
- `lib/shop/` expõe `getProducts`, `getProduct`, `getCollection`, `search`, `getPage`, e as operações do carrinho.
- Com `SHOPIFY_STORE_DOMAIN` e `SHOPIFY_STOREFRONT_TOKEN` definidos, usa a Storefront API (Cart API para o carrinho; checkout redireciona para a Shopify).
- Sem as variáveis, usa `data/sample-products.ts` e carrinho local. Trocar = preencher `.env.local`.
- `.env.example` sem valores. Nenhuma chave no código.
- Tipos próprios (`Product`, `Variant`, `Collection`, `Cart`) iguais nos dois modos.

## Rotas
`/`, `/collections/[handle]` (inclui "Ver tudo"), `/products/[handle]`, `/cart`, `/search`, `/pages/[slug]` (Sobre nós, Contato, Envio, Reembolso, Privacidade).
Políticas vêm da Shopify; no modo exemplo mostram aviso "texto carregado da Shopify".

## Menu e categorias
Lista única em `data/menu.ts` (alimenta menu e página de categorias): Ver tudo, Cosméticos brasileiros, Biquínis (Anami), Colares, Colares Rivieras, Chokers, Braceletes, Pulseiras, Brincos, Anéis, Infantis, Relógios Inspiração, Piercing fake, Correntes masculinas, Pulseiras masculinas, Brincos masculinos, Login. Acentos corretos, sem repetição, links gerados do `handle`.

## Página inicial (ordem)
Avisos → cabeçalho → banner principal → categorias → lançamentos → mais vendidos → correntes masculinas → piercing fake → formas de pagamento → nossa história → cadastro de e-mail → rodapé.
- Banner: formato próprio (grade editorial de produtos), diferente dos heros dos outros sites.
- Avisos: "We ship nationwide"; "We accept Venmo"; parcelamento em 4x com AfterPay, Klarna e Affirm; "GOD BLESS YOU"; prazo maior para joias finas (**texto a confirmar com a cliente**).
- Nossa história: amor por joias, qualidade e carinho com o cliente; "Obrigada por fazer parte da nossa história."

## Coleção e produto
- Coleção: filtro por disponibilidade e preço, ordenação; estado na URL.
- Esgotado: selo claro no card e na página, botão desativado, fora de lançamentos e mais vendidos.
- Piercing fake: "preço a confirmar" até a cliente informar.
- Um único seletor de país/moeda, no cabeçalho.

## Visual
Fundo `#f7f2ea`, bege `#ece2d1`, preto `#171412`, dourado `#a9813f`. Títulos Cormorant Garamond, textos Jost. Elegante, muito espaço em branco, mobile-first. Logo "STEPHANIE JEWELRY" serifada com coroa: **provisório** (texto + SVG da coroa) em um único arquivo para troca pelo original. Referência visual: Brilhante Conceito (só o espírito; o código dele é CSS puro, aqui é Tailwind).

## Segurança e qualidade
Sem chaves no repo. Validar entradas de busca/filtro. Acessibilidade: foco visível, contraste, alt em imagens, rótulos nos formulários. SEO: metadados por página, `sitemap` e dados estruturados de produto.

## Testes
Testes pequenos da camada de dados (filtro, ordenação, esgotado fora dos destaques, menu sem duplicatas). Verificação manual em 390 px e 820 px na etapa 5.

## Etapas (pausa para revisão após cada uma)
1. Layout e tema. 2. Página inicial com dados de exemplo. 3. Coleção e produto. 4. Carrinho e Storefront API. 5. Páginas restantes, SEO, acessibilidade e celular.

## Pendências da cliente
Arquivo do logo; texto do aviso de prazo para joias finas; preço do piercing fake; credenciais da Shopify; fotos reais; dados de contato.
