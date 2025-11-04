"use client";

import { Loan } from "../types";

export default function LoanCard({ loan }: { loan: Loan }) {
  return (
    <div className="bg-white shadow rounded p-4">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-gray-500">Loan ID</div>
          <div className="font-medium">#{loan.id}</div>
          <div className="text-xs text-gray-400">Account: {loan.accountId}</div>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-500">EMI</div>
          <div className="font-semibold">৳ {loan.emiAmount?.toFixed(2)}</div>
          <div className="text-xs text-gray-400">{loan.tenureMonths} months</div>
        </div>
      </div>
    </div>
  );
}
