export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', { minimumFractionDigits: 2 }).format(amount);
}