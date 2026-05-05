import { useState } from "react";

export default function MonthFilter({ setMonth }) {
  return (
    <input
      type="month"
      onChange={(e) => setMonth(e.target.value)}
    />
  );
}