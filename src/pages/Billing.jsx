import { useState } from "react";
import { Card, Badge, Btn, PageHeader, Table, StatCard } from "../components/UI";
import { bills as initialBills } from "../data";

function BillModal({ bill, onClose }) {
  const total = bill.items.reduce((a, i) => a + i.amt, 0);
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(26,22,18,0.5)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div style={{ background: '#fff', borderRadius: 20, width: '100%', maxWidth: 460, boxShadow: '0 20px 60px rgba(0,0,0,0.2)' }}>
        {/* Invoice header */}
        <div style={{ background: '#1A1612', padding: '24px 28px', borderRadius: '20px 20px 0 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 22, color: '#FAF7F2' }}>Invoice</div>
            <div style={{ fontSize: 13, color: 'rgba(250,247,242,0.45)', marginTop: 2 }}>{bill.id} · {bill.date}</div>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'rgba(250,247,242,0.5)', fontSize: 22, cursor: 'pointer' }}>×</button>
        </div>
        <div style={{ padding: 28 }}>
          <div style={{ marginBottom: 18 }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: '#7A7269', textTransform: 'uppercase', letterSpacing: '0.4px', marginBottom: 2 }}>Patient</div>
            <div style={{ fontWeight: 600, fontSize: 16 }}>{bill.patient}</div>
          </div>
          <div style={{ border: '1px solid #E8E3DC', borderRadius: 12, overflow: 'hidden', marginBottom: 18 }}>
            {bill.items.map((item, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 16px', borderBottom: i < bill.items.length - 1 ? '1px solid #F0ECE5' : 'none' }}>
                <span style={{ fontSize: 14 }}>{item.name}</span>
                <span style={{ fontSize: 14, fontWeight: 600 }}>₹{item.amt}</span>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '14px 16px', background: '#FAF7F2', borderTop: '2px solid #E8E3DC' }}>
              <span style={{ fontWeight: 700, fontSize: 15 }}>Total</span>
              <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: 22, color: '#C0392B' }}>₹{total}</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            {bill.status === 'pending' && <Btn style={{ flex: 1, background: '#27AE60' }}>Mark as Paid</Btn>}
            <Btn variant={bill.status === 'pending' ? 'secondary' : 'primary'} onClick={onClose} style={{ flex: 1 }}>
              {bill.status === 'pending' ? 'Close' : 'Print Invoice'}
            </Btn>
          </div>
        </div>
      </div>
    </div>
  );
}

function NewBillModal({ onClose, onAdd }) {
  const [patient, setPatient] = useState('');
  const [items, setItems] = useState([{ name: 'Consultation', amt: '' }]);
  const addItem = () => setItems(prev => [...prev, { name: '', amt: '' }]);
  const setItem = (i, k, v) => setItems(prev => prev.map((it, idx) => idx === i ? { ...it, [k]: v } : it));
  const total = items.reduce((a, i) => a + (parseFloat(i.amt) || 0), 0);

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(26,22,18,0.5)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div style={{ background: '#fff', borderRadius: 20, width: '100%', maxWidth: 480, maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 20px 60px rgba(0,0,0,0.2)' }}>
        <div style={{ padding: '22px 28px', borderBottom: '1px solid #E8E3DC', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 22 }}>New Bill</div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 22, color: '#7A7269', cursor: 'pointer' }}>×</button>
        </div>
        <div style={{ padding: 28 }}>
          <div style={{ marginBottom: 20 }}>
            <label style={{ fontSize: 11, fontWeight: 600, color: '#7A7269', textTransform: 'uppercase', letterSpacing: '0.4px', display: 'block', marginBottom: 6 }}>Patient Name</label>
            <input value={patient} onChange={e => setPatient(e.target.value)} placeholder="Rajveer Singh" style={{ width: '100%', padding: '10px 13px', border: '1.5px solid #E8E3DC', borderRadius: 9, fontSize: 14, background: '#FAF7F2', outline: 'none', fontFamily: "'DM Sans', sans-serif" }} />
          </div>
          <div style={{ marginBottom: 12 }}>
            <label style={{ fontSize: 11, fontWeight: 600, color: '#7A7269', textTransform: 'uppercase', letterSpacing: '0.4px', display: 'block', marginBottom: 10 }}>Bill Items</label>
            {items.map((item, i) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 100px', gap: 10, marginBottom: 8 }}>
                <input value={item.name} onChange={e => setItem(i, 'name', e.target.value)} placeholder="Item name" style={{ padding: '9px 13px', border: '1.5px solid #E8E3DC', borderRadius: 9, fontSize: 14, background: '#FAF7F2', outline: 'none', fontFamily: "'DM Sans', sans-serif" }} />
                <input value={item.amt} onChange={e => setItem(i, 'amt', e.target.value)} type="number" placeholder="₹ 0" style={{ padding: '9px 13px', border: '1.5px solid #E8E3DC', borderRadius: 9, fontSize: 14, background: '#FAF7F2', outline: 'none', fontFamily: "'DM Sans', sans-serif" }} />
              </div>
            ))}
            <button onClick={addItem} style={{ background: 'none', border: '1.5px dashed #E8E3DC', borderRadius: 9, padding: '9px 16px', fontSize: 13, color: '#7A7269', cursor: 'pointer', width: '100%', marginTop: 4 }}>
              + Add Item
            </button>
          </div>
          <div style={{ background: '#FAF7F2', borderRadius: 10, padding: '14px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <span style={{ fontWeight: 600 }}>Total</span>
            <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: 24, color: '#C0392B' }}>₹{total}</span>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <Btn variant="secondary" onClick={onClose} style={{ flex: 1 }}>Cancel</Btn>
            <Btn onClick={() => {
              if (!patient) { alert('Patient name required'); return; }
              onAdd({ id: 'B' + Date.now(), patient, date: new Date().toISOString().split('T')[0], items, status: 'pending', method: '' });
              onClose();
            }} style={{ flex: 1 }}>Generate Bill</Btn>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Billing() {
  const [bills, setBills] = useState(initialBills);
  const [selected, setSelected] = useState(null);
  const [showNew, setShowNew] = useState(false);

  const totalRevenue = bills.filter(b => b.status === 'paid').reduce((a, b) => a + b.items.reduce((s, i) => s + i.amt, 0), 0);
  const pending = bills.filter(b => b.status === 'pending').reduce((a, b) => a + b.items.reduce((s, i) => s + i.amt, 0), 0);

  return (
    <div className="page-enter">
      <PageHeader
        title="Billing"
        subtitle="Patient invoices and payment tracking"
        action={<Btn onClick={() => setShowNew(true)}>+ New Bill</Btn>}
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 24 }}>
        <StatCard icon="✅" label="Revenue Collected" value={`₹${totalRevenue.toLocaleString()}`} bg="#EAFAF1" color="#27AE60" />
        <StatCard icon="⏳" label="Pending Amount" value={`₹${pending.toLocaleString()}`} bg="#FEF9E7" color="#D68910" />
        <StatCard icon="🧾" label="Total Bills" value={bills.length} bg="#EBF5FB" color="#2980B9" />
      </div>

      <Card>
        <Table
          columns={[
            { key: 'id', label: 'Bill ID' },
            { key: 'patient', label: 'Patient' },
            { key: 'date', label: 'Date' },
            { key: 'items', label: 'Amount', render: v => `₹${v.reduce((a, i) => a + i.amt, 0)}` },
            { key: 'status', label: 'Status', render: v => <Badge type={v === 'paid' ? 'success' : 'warning'}>{v}</Badge> },
            { key: 'method', label: 'Payment', render: v => v || <span style={{ color: '#D5CFC7' }}>—</span> },
          ]}
          data={bills}
          onRow={row => setSelected(row)}
        />
      </Card>

      {selected && <BillModal bill={selected} onClose={() => setSelected(null)} />}
      {showNew && <NewBillModal onClose={() => setShowNew(false)} onAdd={b => setBills(prev => [b, ...prev])} />}
    </div>
  );
}
