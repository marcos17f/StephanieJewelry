# Stephanie Jewelry

Loja em Next.js (App Router), TypeScript e Tailwind, com a Shopify como back-end (Storefront API) e checkout da Shopify.

## Rodar

```bash
npm install
npm run dev      # http://localhost:3000 (use -- -p 3450 para outra porta)
npm test         # testes (Vitest)
npm run build
```

## Modo exemplo x Shopify

Sem credenciais o site usa `src/data/sample-products.ts` (nomes e preços de exemplo, fotos do Instagram em `public/media`).
Para ligar a Shopify, copie `.env.example` para `.env.local` e preencha:

```
SHOPIFY_STORE_DOMAIN=sua-loja.myshopify.com
SHOPIFY_STOREFRONT_TOKEN=token-da-storefront-api
```

Nunca coloque chaves no código. Na Shopify:

- Crie coleções com os mesmos `handle` do menu (`src/data/menu.ts`): `aneis`, `colares`, `colares-rivieras`, `chokers`, `braceletes`, `pulseiras`, `brincos`, `infantis`, `relogios-inspiracao`, `piercing-fake`, `correntes-masculinas`, `pulseiras-masculinas`, `brincos-masculinos`, `cosmeticos-brasileiros`, `biquinis-anami`.
- Páginas `sobre-nos` e `contato`; as políticas (envio, reembolso, privacidade) vêm das configurações da loja.
- "Lançamentos" usa os produtos mais recentes e "Mais vendidos" usa a ordenação por vendas.

## Pendências da cliente

Logo original (hoje `public/media/logo.png`, extraído do Instagram), texto do aviso de prazo das joias finas, preço do piercing fake, credenciais da Shopify e fotos de catálogo.
