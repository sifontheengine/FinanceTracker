export function generateInsights(transactions) {
  if (transactions.length === 0) return "No data yet.";

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const balance = totalIncome - totalExpense;

  if (balance < 0) {
    return "⚠️ You're spending more than you earn.";
  }

  if (totalExpense > totalIncome * 0.7) {
    return "⚠️ High spending relative to income.";
  }

  return "✅ Your finances look healthy.";
}