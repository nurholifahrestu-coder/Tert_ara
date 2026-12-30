import Dexie, { type Table } from "dexie";

export type TransactionType = "income" | "expense" | "transfer";
export interface Transaction {
  id?: number;
  type: TransactionType;
  amount: number;
  date: string;
  category: string;
  account: string;
  note?: string;
  createdAt: string;
}

class TertaraDB extends Dexie {
  transactions!: Table<Transaction, number>;
  constructor() {
    super("TERTARA");
    this.version(1).stores({
      transactions: "++id, type, date, category, account"
    });
  }
}

export const db = new TertaraDB();