import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import Summary from "./components/Summary";
import Charts from "./components/Charts";
import Insights from "./components/Insights";
import { useState } from "react";
import MonthFilter from "./components/MonthFilter";

export default function App() {
  const [month, setMonth] = useState("");

  return (
    <div className="app">
      <h1>💰 Finance Tracker</h1>

      <MonthFilter setMonth={setMonth} />

      <div className="card">
        <TransactionForm />
      </div>

      <div className="dashboard">
        <div className="card">
          <Summary month={month} />
        </div>

        <div className="card" id="charts">
          <Charts month={month} />
        </div>

        <div className="card">
          <Insights month={month} />
        </div>

        <div className="card">
          <TransactionList month={month} />
        </div>
      </div>
    </div>
  );
}