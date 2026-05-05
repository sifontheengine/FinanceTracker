export const getSummary = (transactions) => {
  const income = transactions
    .filter(t => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);

  const expenses = transactions
    .filter(t => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  return {
    income,
    expenses,
    balance: income - expenses
  };
};

export const getInsights = (transactions) => {
  const expenses = transactions.filter(t => t.type === "expense");

  const total = expenses.reduce((a, t) => a + t.amount, 0);

  if (total > 100000) {
    return "⚠️ Your spending is quite high this month.";
  }

  if (expenses.length < 5) {
    return "✅ Great job keeping your spending low!";
  }

  return "📊 Your spending is moderate.";
};