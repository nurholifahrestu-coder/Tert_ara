import { useEffect, useMemo, useState } from "react";
import { Activity, ArrowDownLeft, ArrowUpRight, Plus, Wallet, Moon, Sun, Trash2, RefreshCw } from "lucide-react";
import { db, type Transaction, type TransactionType } from "./db";

const money = (n: number) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);
const today = () => new Date().toISOString().slice(0, 10);

export default function App() {
  const [items, setItems] = useState<Transaction[]>([]);
  const [dark, setDark] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [type, setType] = useState<TransactionType>("expense");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Kebutuhan");
  const [account, setAccount] = useState("Tunai");
  const [date, setDate] = useState(today());
  const [note, setNote] = useState("");

  async function load() { setItems(await db.transactions.orderBy("date").reverse().toArray()); }
  useEffect(() => { void load(); }, []);

  const totals = useMemo(() => {
    const month = today().slice(0, 7);
    const current = items.filter(x => x.date.startsWith(month));
    const income = current.filter(x => x.type === "income").reduce((s, x) => s + x.amount, 0);
    const expense = current.filter(x => x.type === "expense").reduce((s, x) => s + x.amount, 0);
    return { income, expense, balance: items.reduce((s, x) => s + (x.type === "income" ? x.amount : x.type === "expense" ? -x.amount : 0), 0) };
  }, [items]);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const value = Number(amount);
    if (!Number.isSafeInteger(value) || value <= 0) return;
    await db.transactions.add({ type, amount: value, category, account, date, note, createdAt: new Date().toISOString() });
    setAmount(""); setNote(""); setShowForm(false); await load();
  }

  async function remove(id?: number) { if (id && confirm("Hapus transaksi ini?")) { await db.transactions.delete(id); await load(); } }

  return <div className={dark ? "app dark" : "app"}>
    <header className="topbar">
      <div className="brand"><div className="logo">T</div><div><strong>TERTARA</strong><small>Keuangan Tertata, Keputusan Lebih Baik.</small></div></div>
      <button className="icon-btn" onClick={() => setDark(!dark)} aria-label="Ubah tema">{dark ? <Sun size={19}/> : <Moon size={19}/>}</button>
    </header>
    <main>
      <section className="welcome"><div><span className="eyebrow">RINGKASAN KEUANGAN</span><h1>Keuangan Anda,<br/>lebih terkendali.</h1><p>Catat. Pantau. Kendalikan.</p></div><div className="welcome-icon"><Wallet size={34}/></div></section>
      <section className="balance-card"><span>Total saldo tercatat</span><h2>{money(totals.balance)}</h2><div className="balance-foot"><span><Activity size={15}/> Berdasarkan transaksi tersimpan</span><span className="offline">● Data lokal</span></div></section>
      <section className="stats">
        <article className="stat"><div className="stat-icon income"><ArrowDownLeft size={18}/></div><span>Pemasukan bulan ini</span><strong>{money(totals.income)}</strong></article>
        <article className="stat"><div className="stat-icon expense"><ArrowUpRight size={18}/></div><span>Pengeluaran bulan ini</span><strong>{money(totals.expense)}</strong></article>
      </section>
      <section className="transactions">
        <div className="section-head"><div><span className="eyebrow">AKTIVITAS</span><h3>Transaksi terbaru</h3></div><button className="primary" onClick={() => setShowForm(true)}><Plus size={17}/> Tambah</button></div>
        {items.length === 0 ? <div className="empty"><div className="empty-icon"><Wallet size={25}/></div><strong>Belum ada transaksi</strong><p>Mulai catat pemasukan atau pengeluaran pertama Anda.</p><button className="primary" onClick={() => setShowForm(true)}><Plus size={16}/> Catat transaksi</button></div> :
          <div className="list">{items.map(x => <div className="transaction" key={x.id}><div className={x.type === "income" ? "tx-icon income" : "tx-icon expense"}>{x.type === "income" ? <ArrowDownLeft size={18}/> : <ArrowUpRight size={18}/>}</div><div className="tx-info"><strong>{x.category}</strong><small>{x.date} · {x.account}{x.note ? " · " + x.note : ""}</small></div><strong className={x.type === "income" ? "positive" : "negative"}>{x.type === "income" ? "+" : "-"}{money(x.amount)}</strong><button className="delete" onClick={() => remove(x.id)} aria-label="Hapus"><Trash2 size={16}/></button></div>)}</div>}
      </section>
      <div className="sync-note"><RefreshCw size={15}/> Data disimpan di perangkat ini. Sinkronisasi cloud belum dikonfigurasi.</div>
    </main>
    {showForm && <div className="modal-backdrop" onClick={() => setShowForm(false)}><form className="modal" onSubmit={save} onClick={e => e.stopPropagation()}><div className="modal-head"><h3>Tambah transaksi</h3><button type="button" className="icon-btn" onClick={() => setShowForm(false)}>×</button></div>
      <label>Jenis transaksi<select value={type} onChange={e => setType(e.target.value as TransactionType)}><option value="expense">Pengeluaran</option><option value="income">Pemasukan</option></select></label>
      <label>Nominal (IDR)<input required type="number" min="1" step="1" inputMode="numeric" value={amount} onChange={e => setAmount(e.target.value)} placeholder="Contoh: 50000"/></label>
      <label>Kategori<input required value={category} onChange={e => setCategory(e.target.value)}/></label>
      <label>Akun / dompet<input required value={account} onChange={e => setAccount(e.target.value)}/></label>
      <label>Tanggal<input required type="date" value={date} onChange={e => setDate(e.target.value)}/></label>
      <label>Catatan (opsional)<input value={note} onChange={e => setNote(e.target.value)} placeholder="Keterangan transaksi"/></label>
      <button className="primary submit" type="submit">Simpan transaksi</button>
    </form></div>}
    <footer>TERTARA <span>•</span> Catat. Pantau. Kendalikan.</footer>
  </div>;
}