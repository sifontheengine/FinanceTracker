// import { useFinance } from "../context/FinanceContext";
import { generateInsights } from "../utils/insights";
import { useEffect, useState } from "react";
import { useFinance } from "../context/FinanceContext";

export default function Insights({month}) {
  const { transactions } = useFinance();
  const [insight, setInsight] = useState("Loading...");

  useEffect(() => {
    // const filtered = month
    //   ? transactions.filter((t) => t.date.startsWith(month))
    //   : transactions;

    fetch("../api/insights", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ transactions: transactions }),
    })
      .then((res) => res.json())
      .then((data) => setInsight(data.insight));
  }, [transactions, month]);

  return <p>{insight}</p>;
}