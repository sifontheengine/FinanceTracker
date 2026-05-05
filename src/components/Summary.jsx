import { useFinance } from "../context/FinanceContext";

export default function Summary() {
  const { transactions } = useFinance();

  // const filtered = month
  //   ? transactions.filter((t) => t.date.startsWith(month))
  //   : transactions;

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  return (
  <div className="summary">
    <div>
      <h4>Income</h4>
      <p className="income">₦{income}</p>
    </div>
    <br />

    <div>
      <h4>Expense</h4>
      <p className="expense">₦{expense}</p>
    </div>
    <br />

    <div>
      <h4>Balance</h4>
      <p>₦{income - expense}</p>
    </div>
  </div>
);

  // return (
  //   <div>
  //     <h3>Summary</h3>
  //     <p>Income: ₦{income}</p>
  //     <p>Expense: ₦{expense}</p>
  //     <p>Balance: ₦{income - expense}</p>
  //   </div>
  // );
}