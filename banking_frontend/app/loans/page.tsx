"use client";

import { useEffect, useState } from "react";
import { getLoans, applyLoan } from "../../lib/api";
import LoanCard from "../../components/LoanCard";
import { Loan } from "../../types";

export default function LoansPage() {
  const [loans, setLoans] = useState<Loan[]>([]);
  const [loading, setLoading] = useState(true);
  const [accountId, setAccountId] = useState<number | "">("");
  const [principal, setPrincipal] = useState<number | "">("");
  const [interestRate, setInterestRate] = useState<number | "">("");
  const [tenureMonths, setTenureMonths] = useState<number | "">("");

  async function load() {
    setLoading(true);
    try {
      const data = await getLoans();
      setLoans(data);
    } catch (err) {
      alert(String(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function onApply(e: React.FormEvent) {
    e.preventDefault();
    if (accountId === "" || principal === "" || interestRate === "" || tenureMonths === "") return alert("Fill all fields");
    try {
      await applyLoan({
        accountId: Number(accountId),
        principal: Number(principal),
        interestRate: Number(interestRate),
        tenureMonths: Number(tenureMonths)
      });
      setAccountId("");
      setPrincipal("");
      setInterestRate("");
      setTenureMonths("");
      await load();
    } catch (err) {
      alert(String(err));
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Loans</h2>
      </div>

      <form onSubmit={onApply} className="bg-white p-4 rounded shadow grid md:grid-cols-4 gap-3">
        <input value={accountId} onChange={(e) => setAccountId(e.target.value === "" ? "" : Number(e.target.value))} placeholder="Account ID" className="p-2 border rounded" />
        <input value={principal} onChange={(e) => setPrincipal(e.target.value === "" ? "" : Number(e.target.value))} placeholder="Principal" className="p-2 border rounded" />
        <input value={interestRate} onChange={(e) => setInterestRate(e.target.value === "" ? "" : Number(e.target.value))} placeholder="Interest rate (annual %)" className="p-2 border rounded" />
        <input value={tenureMonths} onChange={(e) => setTenureMonths(e.target.value === "" ? "" : Number(e.target.value))} placeholder="Tenure (months)" className="p-2 border rounded" />
        <div className="md:col-span-4">
          <button className="px-4 py-2 bg-emerald-600 text-white rounded">Apply Loan</button>
        </div>
      </form>

      {loading ? (
        <div>Loading loans...</div>
      ) : loans.length === 0 ? (
        <div>No loans yet.</div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {loans.map((loan) => (
            <LoanCard key={loan.id} loan={loan} />
          ))}
        </div>
      )}
    </div>
  );
}
