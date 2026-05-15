"use client";

import { useState } from "react";

export default function HomePage() {
  const [result, setResult] = useState<string | null>(null);

  async function handleSplit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001"}/split`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contractId: form.get("contractId"),
        token: form.get("token"),
        recipients: (form.get("recipients") as string).split(",").map((s) => s.trim()),
        amount: form.get("amount"),
      }),
    });
    const data = await res.json();
    setResult(JSON.stringify(data, null, 2));
  }

  return (
    <main style={{ maxWidth: 600, margin: "2rem auto", fontFamily: "sans-serif" }}>
      <h1>WaveSplit</h1>
      <form onSubmit={handleSplit} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <input name="contractId" placeholder="Contract ID" required />
        <input name="token" placeholder="Token address" required />
        <input name="recipients" placeholder="Recipients (comma-separated)" required />
        <input name="amount" placeholder="Amount (stroops)" required />
        <button type="submit">Split</button>
      </form>
      {result && <pre style={{ marginTop: "1rem", background: "#f4f4f4", padding: 12 }}>{result}</pre>}
    </main>
  );
}
