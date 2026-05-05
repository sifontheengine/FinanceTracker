import { useFinance } from "../context/FinanceContext";

export default function TransactionList() {
  const { transactions, deleteTransaction } = useFinance();

  // const filtered = month
  //   ? transactions.filter((t) => t.date.startsWith(month))
  //   : transactions;

  return (
  <div>
    <h3>Transactions</h3>

    {transactions.map((t) => (
      <div className="transaction" key={t.id}>
        <span>
          {t.text} - ₦{t.amount}
        </span>

        <button onClick={() => deleteTransaction(t.id)}>x</button>
      </div>
    ))}
  </div>
);

  // return (
  //   <div>
  //     <h3>Transactions</h3>
  //     {transactions.map((t) => (
  //       <div key={t.id}>
  //         {t.text} - ₦{t.amount} ({t.type})
  //         <button onClick={() => deleteTransaction(t.id)}>x</button>
  //       </div>
  //     ))}
  //   </div>
  // );
}