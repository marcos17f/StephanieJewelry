export type MenuItem = { label: string; handle: string; href: string };

const col = (label: string, handle: string): MenuItem => ({
  label,
  handle,
  href: `/collections/${handle}`,
});

export const menu: MenuItem[] = [
  col("Ver tudo", "all"),
  col("Cosméticos brasileiros", "cosmeticos-brasileiros"),
  col("Biquínis (Anami)", "biquinis-anami"),
  col("Colares", "colares"),
  col("Colares Rivieras", "colares-rivieras"),
  col("Chokers", "chokers"),
  col("Braceletes", "braceletes"),
  col("Pulseiras", "pulseiras"),
  col("Brincos", "brincos"),
  col("Anéis", "aneis"),
  col("Infantis", "infantis"),
  col("Relógios Inspiração", "relogios-inspiracao"),
  col("Piercing fake", "piercing-fake"),
  col("Correntes masculinas", "correntes-masculinas"),
  col("Pulseiras masculinas", "pulseiras-masculinas"),
  col("Brincos masculinos", "brincos-masculinos"),
  { label: "Login", handle: "login", href: "/account" },
];
