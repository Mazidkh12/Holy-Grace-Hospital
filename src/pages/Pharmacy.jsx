import { useState } from "react";
import { Card, Badge, Btn, PageHeader, Table, StatCard } from "../components/UI";
import { medicines as initialMeds } from "../data";

function AddMedModal({ onClose, onAdd }) {
  const [form, setForm] = useState({ name: '', category: '', stock: '', price: '', expiry: '', supplier: '' });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(26,22,18,0.5)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div style={{ background: '#fff', borderRadius: 20, width: '100%', maxWidth: 480, boxShadow: '0 20px 60px rgba(0,0,0,0.2)' }}>
        <div style={{ padding: '22px 28px', borderBottom: '1px solid #E8E3DC', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 22 }}>Add Medicine</div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 22, color: '#7A7269', cursor: 'pointer' }}>×</button>
        </div>
        <div style={{ padding: 28 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <div style={{ gridColumn: '1/-1' }}>
              <label style={{ fontSize: 11, fontWeight: 600, color: '#7A7269', textTransform: 'uppercase', letterSpacing: '0.4px', display: 'block', marginBottom: 5 }}>Medicine Name</label>
              <input placeholder="Paracetamol 500mg" value={form.name} onChange={e => set('name', e.target.value)} style={{ width: '100%', padding: '10px 13px', border: '1.5px solid #E8E3DC', borderRadius: 9, fontSize: 14, background: '#FAF7F2', outline: 'none', fontFamily: "'DM Sans', sans-serif" }} />
            </div>
            {[
              ['Category', 'category', 'Analgesic'],
              ['Supplier', 'supplier', 'Sun Pharma'],
              ['Stock (units)', 'stock', '100'],
              ['Price (₹)', 'price', '2.50'],
              ['Expiry (YYYY-MM)', 'expiry', '2027-06'],
            ].map(([lbl, key, ph]) => (
              <div key={key}>
                <label style={{ fontSize: 11, fontWeight: 600, color: '#7A7269', textTransform: 'uppercase', letterSpacing: '0.4px', display: 'block', marginBottom: 5 }}>{lbl}</label>
                <input placeholder={ph} value={form[key]} onChange={e => set(key, e.target.value)} style={{ width: '100%', padding: '10px 13px', border: '1.5px solid #E8E3DC', borderRadius: 9, fontSize: 14, background: '#FAF7F2', outline: 'none', fontFamily: "'DM Sans', sans-serif" }} />
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
            <Btn variant="secondary" onClick={onClose} style={{ flex: 1 }}>Cancel</Btn>
            <Btn onClick={() => {
              if (!form.name) { alert('Name required'); return; }
              onAdd({ id: 'M' + Date.now(), ...form, stock: parseInt(form.stock) || 0, price: parseFloat(form.price) || 0, low: (parseInt(form.stock) || 0) < 20 });
              onClose();
            }} style={{ flex: 1 }}>Add Medicine</Btn>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Pharmacy() {
  const [meds, setMeds] = useState(initialMeds);
  const [search, setSearch] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [filter, setFilter] = useState('all');

  const filtered = meds.filter(m =>
    (filter === 'all' || (filter === 'low' && m.low)) &&
    (m.name.toLowerCase().includes(search.toLowerCase()) || m.category.toLowerCase().includes(search.toLowerCase()))
  );

  const catColors = { Analgesic: '#EBF5FB', Antibiotic: '#FEF9E7', Antidiabetic: '#EAFAF1', Cardiac: '#FDECEA', Antihistamine: '#F5F0FF', Antacid: '#FFF0F0' };

  return (
    <div className="page-enter">
      <PageHeader
        title="Pharmacy"
        subtitle="Medicine inventory & stock management"
        action={<Btn onClick={() => setShowAdd(true)}>+ Add Medicine</Btn>}
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 24 }}>
        <StatCard icon="💊" label="Total Medicines" value={meds.length} bg="#EBF5FB" color="#2980B9" />
        <StatCard icon="📦" label="Total Stock" value={meds.reduce((a, m) => a + m.stock, 0)} bg="#EAFAF1" color="#27AE60" />
        <StatCard icon="🔴" label="Low Stock" value={meds.filter(m => m.low).length} sub="Need reorder" bg="#FDECEA" color="#C0392B" />
        <StatCard icon="📅" label="Expiring Soon" value="1" sub="Within 3 months" bg="#FEF9E7" color="#D68910" />
      </div>

      <Card>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid #F0ECE5', display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: 180 }}>
            <span style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: '#7A7269' }}>🔍</span>
            <input placeholder="Search medicines…" value={search} onChange={e => setSearch(e.target.value)} style={{ width: '100%', padding: '9px 12px 9px 34px', border: '1.5px solid #E8E3DC', borderRadius: 9, fontSize: 14, background: '#FAF7F2', outline: 'none', fontFamily: "'DM Sans', sans-serif" }} />
          </div>
          {['all', 'low'].map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{ padding: '7px 16px', borderRadius: 99, border: `1.5px solid ${filter === f ? '#C0392B' : '#E8E3DC'}`, background: filter === f ? '#C0392B' : '#fff', color: filter === f ? '#fff' : '#7A7269', fontSize: 13, fontWeight: 500, cursor: 'pointer', transition: 'all 0.18s' }}>
              {f === 'all' ? 'All Stock' : '🔴 Low Stock'}
            </button>
          ))}
        </div>
        <Table
          columns={[
            { key: 'id', label: 'ID' },
            { key: 'name', label: 'Medicine Name', render: v => <span style={{ fontWeight: 500 }}>{v}</span> },
            { key: 'category', label: 'Category', render: v => (
              <span style={{ background: catColors[v] || '#F0ECE5', padding: '3px 10px', borderRadius: 99, fontSize: 12, fontWeight: 500 }}>{v}</span>
            )},
            { key: 'stock', label: 'Stock', render: (v, r) => (
              <span style={{ fontWeight: 700, color: r.low ? '#C0392B' : '#1A1612' }}>{v}</span>
            )},
            { key: 'price', label: 'Price', render: v => `₹${v}` },
            { key: 'expiry', label: 'Expiry' },
            { key: 'supplier', label: 'Supplier' },
            { key: 'low', label: 'Status', render: v => <Badge type={v ? 'danger' : 'success'}>{v ? 'Low Stock' : 'OK'}</Badge> },
          ]}
          data={filtered}
        />
      </Card>

      {showAdd && <AddMedModal onClose={() => setShowAdd(false)} onAdd={m => setMeds(prev => [m, ...prev])} />}
    </div>
  );
}
