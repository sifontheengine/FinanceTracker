import { PieChart, Pie, Cell, Tooltip } from "recharts";
import { useFinance } from "../context/FinanceContext";

export default function Charts() {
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

  const data = [
    { name: "Income", value: income },
    { name: "Expense", value: expense },
  ];

  // const data = Object.values(
  //   filtered.reduce((acc, t) => {
  //     if (!acc[t.category]) {
  //       acc[t.category] = { name: t.category, value: 0 };
  //     }
  //     acc[t.category].value += t.amount;
  //     return acc;
  //   }, {})
  // );

  return (
    <PieChart width={300} height={300}>
      <Pie data={data} dataKey="value" outerRadius={100}>
        <Cell fill="green" />
        <Cell fill="red" />
      </Pie>
      <Tooltip />
    </PieChart>
  );
}