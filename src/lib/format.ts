export const formatPrice = (n: number | null) => (n === null ? "Preço a confirmar" : `US$ ${n.toFixed(2)}`);
