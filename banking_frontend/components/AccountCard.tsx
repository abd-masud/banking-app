"use client";

import { Account } from "../types";
import Link from "next/link";

export default function AccountCard({ account }: { account: Account }) {
  return (
    <div className="bg-white shadow rounded p-4">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-gray-500">Holder</div>
          <div className="font-medium">{account.holderName}</div>
          <div className="text-xs text-gray-400">{account.accountNumber}</div>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-500">Balance</div>
          <div className="font-semibold text-lg">৳ {account.balance.toFixed(2)}</div>
          <Link href={`/accounts/${account.id}`} className="mt-2 inline-block text-xs text-sky-600">Manage →</Link>
        </div>
      </div>
    </div>
  );
}
