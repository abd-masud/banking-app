export interface Account {
  id: number;
  holderName: string;
  accountNumber?: string;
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
