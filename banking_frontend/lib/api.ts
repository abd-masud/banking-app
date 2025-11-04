export const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

export async function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...init
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`${res.status} ${res.statusText}: ${body}`);
  }
  return (await res.json()) as T;
}

export interface Account {
  id: number;
  holderName: string;
  balance: number;
  createdAt?: string;
}

export interface Loan {
  id: number;
  accountId: number;
  principal: number;
  interestRate: number;
  tenureMonths: number;
  remainingAmount: number;
  emiAmount: number;
  createdAt?: string;
}

export interface Payment {
  id: number;
  loanId: number;
  amount: number;
  paymentDate: string;
}

export async function getAccounts() {
  return fetchJson<Account[]>(`${BASE_URL}/api/accounts`);
}

export async function getAccount(id: number) {
  return fetchJson<Account>(`${BASE_URL}/api/accounts/${id}`);
}

export async function createAccount(payload: { holderName: string; balance?: number }) {
  return fetchJson<Account>(`${BASE_URL}/api/accounts`, {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export async function deposit(accountId: number, amount: number) {
  return fetchJson<Account>(
    `${BASE_URL}/api/accounts/${accountId}/deposit?amount=${amount}`,
    { method: "POST" }
  );
}

export async function withdraw(accountId: number, amount: number) {
  return fetchJson<Account>(
    `${BASE_URL}/api/accounts/${accountId}/withdraw?amount=${amount}`,
    { method: "POST" }
  );
}

export async function transfer(from: number, to: number, amount: number) {
  return fetchJson<string>(
    `${BASE_URL}/api/accounts/transfer?from=${from}&to=${to}&amount=${amount}`,
    { method: "POST" }
  );
}

export async function getLoans() {
  return fetchJson<Loan[]>(`${BASE_URL}/api/loans`);
}

export async function getLoan(id: number) {
  return fetchJson<Loan>(`${BASE_URL}/api/loans/${id}`);
}

export async function applyLoan(payload: {
  accountId: number;
  principal: number;
  interestRate: number;
  tenureMonths: number;
}) {
  return fetchJson<Loan>(`${BASE_URL}/api/loans`, {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export async function payLoan(loanId: number, amount: number) {
  return fetchJson<Payment>(
    `${BASE_URL}/api/loans/${loanId}/pay?amount=${amount}`,
    { method: "POST" }
  );
}
