"use client";

import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getAccount, deposit, withdraw, transfer } from "../../../lib/api";
import { Account } from "../../../types";

export default function AccountDetail() {
  const pathname = usePathname();
  const id = Number(pathname.split("/").pop());
  const [account, setAccount] = useState<Account | null>(null);
  const [loading, setLoading] = useState(true);
  const [amount, setAmount] = useState<number | "">("");
  const [toId, setToId] = useState<number | "">("");
  const router = useRouter();

  async function load() {
    setLoading(true);
    try {
      const data = await getAccount(id);
      setAccount(data);
    } catch (err) {
      alert(String(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!isNaN(id)) load();
  }, [id]);

  async function onDeposit(e: React.FormEvent) {
    e.preventDefault();
    if (amount === "" || Number(amount) <= 0) return alert("Enter positive amount");
    try {
      await deposit(id, Number(amount));
      setAmount("");
      await load();
    } catch (err) {
      alert(String(err));
    }
  }

  async function onWithdraw(e: React.FormEvent) {
    e.preventDefault();
    if (amount === "" || Number(amount) <= 0) return alert("Enter positive amount");
    try {
      await withdraw(id, Number(amount));
      setAmount("");
      await load();
    } catch (err) {
      alert(String(err));
    }
  }

  async function onTransfer(e: React.FormEvent) {
    e.preventDefault();
    if (amount === "" || Number(amount) <= 0 || toId === "") return alert("Enter amount and to-account id");
    try {
      await transfer(id, Number(toId), Number(amount));
      setAmount("");
      setToId("");
      await load();
      router.push("/accounts");
    } catch (err) {
      alert(String(err));
    }
  }

  if (isNaN(id)) return <div>Invalid account id</div>;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Account Detail</h2>
      </div>

      {loading ? (
        <div>Loading...</div>
      ) : account ? (
        <>
          <div className="bg-white p-4 rounded shadow">
            <div className="flex justify-between">
              <div>
                <div className="text-sm text-gray-500">Holder</div>
                <div className="font-medium">{account.holderName}</div>
                <div className="text-xs text-gray-400">{account.accountNumber}</div>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-500">Balance</div>
                <div className="font-semibold text-lg">৳ {account.balance.toFixed(2)}</div>
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <form onSubmit={onDeposit} className="bg-white p-4 rounded shadow space-y-2">
              <div className="text-sm font-medium">Deposit</div>
              <input value={amount} onChange={(e) => setAmount(e.target.value === "" ? "" : Number(e.target.value))} placeholder="Amount" className="p-2 border rounded w-full" />
              <button className="px-3 py-2 bg-emerald-600 text-white rounded">Deposit</button>
            </form>

            <form onSubmit={onWithdraw} className="bg-white p-4 rounded shadow space-y-2">
              <div className="text-sm font-medium">Withdraw</div>
              <input value={amount} onChange={(e) => setAmount(e.target.value === "" ? "" : Number(e.target.value))} placeholder="Amount" className="p-2 border rounded w-full" />
              <button className="px-3 py-2 bg-orange-500 text-white rounded">Withdraw</button>
            </form>

            <form onSubmit={onTransfer} className="bg-white p-4 rounded shadow space-y-2">
              <div className="text-sm font-medium">Transfer</div>
              <input value={toId} onChange={(e) => setToId(e.target.value === "" ? "" : Number(e.target.value))} placeholder="To account id" className="p-2 border rounded w-full" />
              <input value={amount} onChange={(e) => setAmount(e.target.value === "" ? "" : Number(e.target.value))} placeholder="Amount" className="p-2 border rounded w-full" />
              <button className="px-3 py-2 bg-sky-600 text-white rounded">Transfer</button>
            </form>
          </div>
        </>
      ) : (
        <div>Account not found</div>
      )}
    </div>
  );
}
