const reais = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

/** 30000 → "R$ 30.000" (Brazilian format, kept in the English UI). The space after R$ is non-breaking, so an amount never splits across lines (critique 4c F18). */
export function formatMoney(amount: number): string {
  return reais.format(amount).replace(/\s/g, " ");
}
