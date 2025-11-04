"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { getLoan, payLoan } from "../../../lib/api";
import { Loan } from "../../../types";

export default function LoanDetail() {
  const pathname = usePathname();
  const id = Number(pathname.split("/").pop());
  const [loan, setLoan] = useState<Loan | null>(null);
  const [loading, setLoading] = useState(true);
  const [amount, setAmount] = useState<number | "">("");

  async function load() {
    setLoading(true);
    try {
      const data = await getLoan(id);
      setLoan(data);
    } catch (err) {
      alert(String(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!isNaN(id)) load();
  }, [id]);

  async function onPay(e: React.FormEvent) {
    e.preventDefault();
    if (amount === "" || Number(amount) <= 0) return alert("Enter positive amount");
    try {
      await payLoan(id, Number(amount));
      setAmount("");
      await load();
    } catch (err) {
      alert(String(err));
    }
  }

  if (isNaN(id)) return <div>Invalid loan id</div>;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Loan Detail</h2>
      </div>

      {loading ? (
        <div>Loading...</div>
      ) : loan ? (
        <>
          <div className="bg-white p-4 rounded shadow">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <div className="text-sm text-gray-500">Loan ID</div>
                <div className="font-medium">#{loan.id}</div>
                <div className="text-xs text-gray-400">Account: {loan.accountId}</div>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-500">EMI</div>
                <div className="font-semibold text-lg">৳ {loan.emiAmount?.toFixed(2)}</div>
                <div className="text-xs text-gray-400">{loan.tenureMonths} months</div>
              </div>
            </div>
            <div className="mt-3">
              <div>Principal: ৳ {loan.principal.toFixed(2)}</div>
              <div>Annual Interest: {loan.interestRate}%</div>
            </div>
          </div>

          <form onSubmit={onPay} className="bg-white p-4 rounded shadow space-y-2">
            <div className="text-sm font-medium">Make Payment</div>
            <input value={amount} onChange={(e) => setAmount(e.target.value === "" ? "" : Number(e.target.value))} placeholder="Amount" className="p-2 border rounded w-full" />
            <button className="px-3 py-2 bg-emerald-600 text-white rounded">Pay</button>
          </form>
        </>
      ) : (
        <div>Loan not found</div>
      )}
    </div>
  );
}
