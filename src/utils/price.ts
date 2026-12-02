export function formatPrice(priceBRL: number | undefined): string {
  if (priceBRL === undefined) return 'Sob consulta';
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(priceBRL);
}
