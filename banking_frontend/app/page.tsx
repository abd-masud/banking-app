import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-6">
      <section className="bg-white p-6 rounded shadow">
        <h1 className="text-2xl font-bold">Welcome to Banking Dashboard</h1>
        <p className="text-gray-600 mt-2">Manage accounts and loans built with Spring Boot backend.</p>
        <div className="mt-4 flex gap-3">
          <Link href="/accounts" className="px-4 py-2 bg-sky-600 text-white rounded">Accounts</Link>
          <Link href="/loans" className="px-4 py-2 bg-emerald-600 text-white rounded">Loans</Link>
        </div>
      </section>
    </div>
  );
}
