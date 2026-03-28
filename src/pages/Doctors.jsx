import { useState } from "react";
import { Card, Badge, Btn, PageHeader, Input, Select } from "../components/UI";
import { doctors as initialDoctors } from "../data";

const specs = ['All', 'General Medicine', 'Cardiology', 'Pediatrics', 'Orthopedics', 'Dermatology'];

function DoctorCard({ doc, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: '#fff',
        border: '1px solid #E8E3DC',
        borderRadius: 16,
        padding: 22,
        cursor: 'pointer',
        transition: 'all 0.18s',
        boxShadow: '0 2px 12px rgba(26,22,18,0.05)',
      }}
      onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 30px rgba(26,22,18,0.12)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
      onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 2px 12px rgba(26,22,18,0.05)'; e.currentTarget.style.transform = 'translateY(0)'; }}
    >
      <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', marginBottom: 14 }}>
        <div style={{ width: 54, height: 54, borderRadius: 14, background: '#F0ECE5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26 }}>{doc.avatar}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 2 }}>{doc.name}</div>
          <div style={{ fontSize: 13, color: '#7A7269', marginBottom: 6 }}>{doc.spec}</div>
          <Badge type={doc.avail ? 'success' : 'warning'}>{doc.avail ? '● On Duty' : '○ Leave'}</Badge>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
        {[['⭐', doc.rating, 'Rating'], ['🕐', doc.exp, 'Experience'], ['₹', doc.fee, 'Fee']].map(([icon, val, lbl]) => (
          <div key={lbl} style={{ background: '#FAF7F2', borderRadius: 10, padding: '10px 12px', textAlign: 'center' }}>
            <div style={{ fontSize: 14 }}>{icon}</div>
            <div style={{ fontSize: 13, fontWeight: 700, marginTop: 2 }}>{val}</div>
            <div style={{ fontSize: 10, color: '#7A7269', textTransform: 'uppercase', letterSpacing: '0.3px' }}>{lbl}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DoctorModal({ doc, onClose }) {
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(26,22,18,0.5)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div style={{ background: '#fff', borderRadius: 20, width: '100%', maxWidth: 520, boxShadow: '0 20px 60px rgba(0,0,0,0.2)' }}>
        <div style={{ background: '#1A1612', padding: '24px 28px', borderRadius: '20px 20px 0 0' }}>
          <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            <div style={{ width: 64, height: 64, borderRadius: 16, background: '#F0ECE5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28 }}>{doc.avatar}</div>
            <div>
              <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 22, color: '#FAF7F2' }}>{doc.name}</div>
              <div style={{ fontSize: 13, color: 'rgba(250,247,242,0.5)', marginTop: 2 }}>{doc.spec}</div>
            </div>
            <button onClick={onClose} style={{ marginLeft: 'auto', background: 'none', border: 'none', color: 'rgba(250,247,242,0.5)', fontSize: 22, cursor: 'pointer' }}>×</button>
          </div>
        </div>
        <div style={{ padding: 28 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
            {[
              ['Experience', doc.exp], ['Rating', `${doc.rating} / 5.0`],
              ['Consultation Fee', `₹${doc.fee}`], ['Status', doc.avail ? 'On Duty' : 'On Leave'],
              ['Today Slots', `${doc.slots.length} available`],
            ].map(([k, v]) => (
              <div key={k} style={{ background: '#FAF7F2', borderRadius: 10, padding: '12px 14px' }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: '#7A7269', textTransform: 'uppercase', letterSpacing: '0.4px', marginBottom: 3 }}>{k}</div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{v}</div>
              </div>
            ))}
          </div>
          <div>
            <p style={{ fontSize: 12, fontWeight: 600, color: '#7A7269', textTransform: 'uppercase', letterSpacing: '0.4px', marginBottom: 10 }}>Today's Slots</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {doc.slots.map(s => (
                <span key={s} style={{ padding: '6px 12px', border: '1.5px solid #E8E3DC', borderRadius: 8, fontSize: 13 }}>{s}</span>
              ))}
            </div>
          </div>
          <div style={{ marginTop: 20 }}>
            <Btn onClick={onClose} style={{ width: '100%' }}>Close</Btn>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Doctors() {
  const [doctors] = useState(initialDoctors);
  const [spec, setSpec] = useState('All');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);

  const filtered = doctors.filter(d =>
    (spec === 'All' || d.spec === spec) &&
    d.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page-enter">
      <PageHeader
        title="Doctors"
        subtitle={`${doctors.filter(d => d.avail).length} on duty today`}
        action={<Btn>+ Add Doctor</Btn>}
      />

      <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: 200 }}>
          <div style={{ position: 'relative' }}>
            <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#7A7269' }}>🔍</span>
            <input
              placeholder="Search doctors…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ width: '100%', padding: '10px 14px 10px 36px', border: '1.5px solid #E8E3DC', borderRadius: 9, fontSize: 14, background: '#fff', outline: 'none', fontFamily: "'DM Sans', sans-serif" }}
            />
          </div>
        </div>
        <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap' }}>
          {specs.map(s => (
            <button key={s} onClick={() => setSpec(s)} style={{ padding: '7px 14px', borderRadius: 99, border: `1.5px solid ${spec === s ? '#C0392B' : '#E8E3DC'}`, background: spec === s ? '#C0392B' : '#fff', color: spec === s ? '#fff' : '#7A7269', fontSize: 12, fontWeight: 500, cursor: 'pointer', transition: 'all 0.18s' }}>
              {s}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 18 }}>
        {filtered.map(d => (
          <DoctorCard key={d.id} doc={d} onClick={() => setSelected(d)} />
        ))}
      </div>

      {selected && <DoctorModal doc={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
