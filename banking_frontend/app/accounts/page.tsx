"use client";

import { useEffect, useState } from "react";
import { getAccounts, createAccount } from "../../lib/api";
import AccountCard from "../../components/AccountCard";
import { Account } from "../../types";

export default function AccountsPage() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [loading, setLoading] = useState(true);
  const [holderName, setHolderName] = useState("");
  const [balance, setBalance] = useState<number | "">("");

  async function load() {
    setLoading(true);
    try {
      const data = await getAccounts();
      setAccounts(data);
    } catch (err) {
      console.error(err);
      alert(String(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function onCreate(e: React.FormEvent) {
    e.preventDefault();
    try {
      await createAccount({ holderName, balance: balance === "" ? 0 : Number(balance) });
      setHolderName("");
      setBalance("");
      await load();
    } catch (err) {
      alert(String(err));
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Accounts</h2>
      </div>

      <form onSubmit={onCreate} className="bg-white p-4 rounded shadow grid grid-cols-1 md:grid-cols-3 gap-3">
        <input value={holderName} onChange={(e) => setHolderName(e.target.value)} required placeholder="Holder name" className="p-2 border rounded" />
        <input value={balance} onChange={(e) => setBalance(e.target.value === "" ? "" : Number(e.target.value))} placeholder="Initial balance (optional)" className="p-2 border rounded" />
        <div>
          <button className="px-4 py-2 bg-sky-600 text-white rounded">Create Account</button>
        </div>
      </form>

      {loading ? (
        <div>Loading accounts...</div>
      ) : accounts.length === 0 ? (
        <div>No accounts yet.</div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {accounts.map((acc) => (
            <AccountCard key={acc.id} account={acc} />
          ))}
        </div>
      )}
    </div>
  );
}
