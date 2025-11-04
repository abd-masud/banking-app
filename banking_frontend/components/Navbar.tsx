"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <header className="bg-white shadow-sm">
      <div className="mx-auto max-w-5xl px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-sky-600">Banking UI</Link>
        <nav className="space-x-4">
          <Link href="/accounts" className="text-sm text-gray-700 hover:text-sky-600">Accounts</Link>
          <Link href="/loans" className="text-sm text-gray-700 hover:text-sky-600">Loans</Link>
        </nav>
      </div>
    </header>
  );
}
