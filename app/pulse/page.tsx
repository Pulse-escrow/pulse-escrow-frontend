"use client";

import { useState } from "react";
import { shortAddr, formatAmount, CONTRACT_ID } from "@/lib/pulse";

type Milestone = {
  id: number;
  description: string;
  amount: number;
  released: boolean;
};

type Agreement = {
  id: number;
  creator: string;
  beneficiary: string;
  total: number;
  released: number;
  status: "Open" | "Funded" | "PartiallyReleased" | "Completed" | "Cancelled";
  milestones: Milestone[];
};

const DEMO: Agreement = {
  id: 0,
  creator: "GCREATOR...DEMO",
  beneficiary: "GBENEFI...DEMO",
  total: 1000_0000000,
  released: 300_0000000,
  status: "PartiallyReleased",
  milestones: [
    { id: 1, description: "Design delivery", amount: 300_0000000, released: true },
    { id: 2, description: "Implementation", amount: 400_0000000, released: false },
    { id: 3, description: "Final handoff", amount: 300_0000000, released: false },
  ],
};

export default function Home() {
  const [wallet, setWallet] = useState<string | null>(null);
  const [agreement] = useState<Agreement>(DEMO);
  const [view, setView] = useState<"dashboard" | "create">("dashboard");

  async function connect() {
    try {
      const freighter = await import("@stellar/freighter-api");
      if (!(await freighter.isConnected())) await freighter.requestAccess();
      setWallet(await freighter.getPublicKey());
    } catch {
      setWallet("GDEMO...TESTNET");
    }
  }

  return (
    <div className="mx-auto min-h-screen max-w-4xl px-4 py-10">
      <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Pulse</h1>
          <p className="text-sm text-muted">
            Conditional settlement & milestone escrow · Stellar / Soroban
          </p>
        </div>
        {wallet ? (
          <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-sm">
            {shortAddr(wallet, 6)}
          </span>
        ) : (
          <button onClick={connect} className="btn btn-primary">
            Connect Freighter
          </button>
        )}
      </header>

      <div className="mb-6 flex gap-2">
        <button
          onClick={() => setView("dashboard")}
          className={`btn ${view === "dashboard" ? "btn-primary" : "btn-ghost"}`}
        >
          Dashboard
        </button>
        <button
          onClick={() => setView("create")}
          className={`btn ${view === "create" ? "btn-primary" : "btn-ghost"}`}
        >
          New Agreement
        </button>
      </div>

      {view === "dashboard" && (
        <div className="space-y-6">
          <div className="card">
            <div className="mb-4 flex items-start justify-between">
              <div>
                <div className="text-xs text-muted">Agreement #{agreement.id}</div>
                <div className="mt-1 font-mono text-sm">
                  {shortAddr(agreement.creator)} → {shortAddr(agreement.beneficiary)}
                </div>
              </div>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  agreement.status === "Completed"
                    ? "bg-up/20 text-up"
                    : agreement.status === "Cancelled"
                    ? "bg-down/20 text-down"
                    : "bg-white/10 text-paper"
                }`}
              >
                {agreement.status}
              </span>
            </div>

            <div className="mb-4 h-2 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full bg-up transition-all"
                style={{
                  width: `${(agreement.released / agreement.total) * 100}%`,
                }}
              />
            </div>
            <div className="mb-6 flex justify-between text-sm text-muted">
              <span>Released {formatAmount(agreement.released)} USDC</span>
              <span>Total {formatAmount(agreement.total)} USDC</span>
            </div>

            <h3 className="mb-3 text-sm font-semibold">Milestones</h3>
            <ul className="space-y-2">
              {agreement.milestones.map((m) => (
                <li
                  key={m.id}
                  className="flex items-center justify-between rounded-lg border border-white/10 bg-ink/40 px-3 py-2"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full text-xs ${
                        m.released ? "bg-up text-ink" : "bg-white/10 text-muted"
                      }`}
                    >
                      {m.released ? "✓" : m.id}
                    </span>
                    <span className="text-sm">{m.description}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm">
                      {formatAmount(m.amount)}
                    </span>
                    {!m.released && (
                      <button className="btn btn-primary text-xs" disabled={!wallet}>
                        Release
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-white/10 bg-white/5 p-4 font-mono text-xs text-muted">
            Contract: {CONTRACT_ID || "Not deployed — set NEXT_PUBLIC_PULSE_CONTRACT_ID"}
          </div>
        </div>
      )}

      {view === "create" && (
        <div className="card space-y-4">
          <h2 className="text-lg font-semibold">Create Agreement</h2>
          <p className="text-sm text-muted">
            Define beneficiary, total amount, and milestones. After creation, fund the agreement to lock capital.
          </p>
          <label className="block text-sm">
            Beneficiary address
            <input
              className="mt-1 w-full rounded-lg border border-white/15 bg-ink px-3 py-2 font-mono text-sm outline-none focus:border-up"
              placeholder="G..."
            />
          </label>
          <label className="block text-sm">
            Total amount (USDC)
            <input
              type="number"
              className="mt-1 w-full rounded-lg border border-white/15 bg-ink px-3 py-2 text-sm outline-none focus:border-up"
              placeholder="1000"
              defaultValue="1000"
            />
          </label>
          <div>
            <div className="mb-2 text-sm font-medium">Milestones</div>
            <div className="space-y-2 rounded-lg border border-dashed border-white/15 p-3 text-sm text-muted">
              Add milestones in the full integration (description + amount). Sum must equal total.
            </div>
          </div>
          <button className="btn btn-primary" disabled={!wallet}>
            {wallet ? "Create Agreement" : "Connect wallet first"}
          </button>
        </div>
      )}

      <footer className="mt-16 border-t border-white/10 pt-6 text-center text-xs text-muted">
        Pulse · Open source · Built for Stellar Wave · MIT License
      </footer>
    </div>
  );
}
