const reais = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

/** 30000 → "R$ 30.000" (Brazilian format, kept in the English UI). */
export function formatMoney(amount: number): string {
  return reais.format(amount).replace(/ /g, " ");
}
