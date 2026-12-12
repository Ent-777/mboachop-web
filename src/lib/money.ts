// The house FCFA formatter: 1500 -> "1 500 FCFA".
// fr-FR groups thousands with U+202F (narrow no-break space);
// U+00A0 (no-break space) keeps "FCFA" on the same line as the number.
const groups = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 });

export function formatFcfa(amount: number): string {
  return `${groups.format(amount)} FCFA`;
}
