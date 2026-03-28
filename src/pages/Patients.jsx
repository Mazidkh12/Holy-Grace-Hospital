import { useState } from "react";
import { Card, Badge, Btn, PageHeader, Table, Input, Select } from "../components/UI";
import { patients as initialPatients } from "../data";

function PatientModal({ patient, onClose }) {
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(26,22,18,0.5)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div style={{ background: '#fff', borderRadius: 20, width: '100%', maxWidth: 520, boxShadow: '0 20px 60px rgba(0,0,0,0.2)' }}>
        <div style={{ padding: '22px 28px', borderBottom: '1px solid #E8E3DC', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 22 }}>Patient Profile</div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 22, color: '#7A7269', cursor: 'pointer' }}>×</button>
        </div>
        <div style={{ padding: 28 }}>
          <div style={{ display: 'flex', gap: 18, alignItems: 'center', marginBottom: 24 }}>
            <div style={{ width: 64, height: 64, borderRadius: 16, background: '#FDECEA', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, fontWeight: 700, color: '#C0392B' }}>
              {patient.name[0]}
            </div>
            <div>
              <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 22 }}>{patient.name}</div>
              <div style={{ fontSize: 13, color: '#7A7269' }}>ID: {patient.id} · {patient.age} yrs · {patient.gender}</div>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {[
              ['Blood Group', patient.blood],
              ['Phone', patient.phone],
              ['Last Visit', patient.lastVisit],
              ['Condition', patient.condition],
              ['Assigned Doctor', patient.doctor],
            ].map(([k, v]) => (
              <div key={k} style={{ background: '#FAF7F2', borderRadius: 10, padding: '12px 14px' }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: '#7A7269', textTransform: 'uppercase', letterSpacing: '0.4px', marginBottom: 4 }}>{k}</div>
                <div style={{ fontSize: 14, fontWeight: 500 }}>{v}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 20, display: 'flex', gap: 10 }}>
            <Btn variant="ghost" onClick={onClose} style={{ flex: 1 }}>Close</Btn>
            <Btn style={{ flex: 1 }}>Edit Patient</Btn>
          </div>
        </div>
      </div>
    </div>
  );
}

function AddPatientModal({ onClose, onAdd }) {
  const [form, setForm] = useState({ name: '', age: '', gender: '', blood: '', phone: '', condition: '', doctor: '' });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(26,22,18,0.5)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div style={{ background: '#fff', borderRadius: 20, width: '100%', maxWidth: 520, boxShadow: '0 20px 60px rgba(0,0,0,0.2)' }}>
        <div style={{ padding: '22px 28px', borderBottom: '1px solid #E8E3DC', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 22 }}>Add New Patient</div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 22, color: '#7A7269', cursor: 'pointer' }}>×</button>
        </div>
        <div style={{ padding: 28 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <div style={{ gridColumn: '1/-1' }}><Input label="Full Name" placeholder="Rajveer Singh" value={form.name} onChange={e => set('name', e.target.value)} /></div>
            <Input label="Age" type="number" placeholder="34" value={form.age} onChange={e => set('age', e.target.value)} />
            <Select label="Gender" value={form.gender} onChange={e => set('gender', e.target.value)}>
              <option value="">Select…</option>
              <option>Male</option><option>Female</option><option>Other</option>
            </Select>
            <Select label="Blood Group" value={form.blood} onChange={e => set('blood', e.target.value)}>
              <option value="">Select…</option>
              <option>A+</option><option>A−</option><option>B+</option><option>B−</option>
              <option>O+</option><option>O−</option><option>AB+</option><option>AB−</option>
            </Select>
            <Input label="Phone" placeholder="+91 98765 43210" value={form.phone} onChange={e => set('phone', e.target.value)} />
            <div style={{ gridColumn: '1/-1' }}><Input label="Current Condition" placeholder="Hypertension" value={form.condition} onChange={e => set('condition', e.target.value)} /></div>
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
            <Btn variant="secondary" onClick={onClose} style={{ flex: 1 }}>Cancel</Btn>
            <Btn onClick={() => {
              if (!form.name || !form.phone) { alert('Name and phone required'); return; }
              onAdd({ id: 'P' + String(Date.now()).slice(-3), ...form, lastVisit: new Date().toISOString().split('T')[0], doctor: '—' });
              onClose();
            }} style={{ flex: 1 }}>Add Patient</Btn>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Patients() {
  const [patients, setPatients] = useState(initialPatients);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [showAdd, setShowAdd] = useState(false);

  const filtered = patients.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.condition.toLowerCase().includes(search.toLowerCase()) ||
    p.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page-enter">
      <PageHeader
        title="Patients"
        subtitle={`${patients.length} registered patients`}
        action={<Btn onClick={() => setShowAdd(true)}>+ Add Patient</Btn>}
      />

      <Card style={{ marginBottom: 20, padding: '14px 20px' }}>
        <div style={{ position: 'relative' }}>
          <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#7A7269' }}>🔍</span>
          <input
            placeholder="Search by name, ID, or condition…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ width: '100%', padding: '10px 14px 10px 36px', border: '1.5px solid #E8E3DC', borderRadius: 9, fontSize: 14, background: '#FAF7F2', outline: 'none', fontFamily: "'DM Sans', sans-serif" }}
          />
        </div>
      </Card>

      <Card>
        <Table
          columns={[
            { key: 'id', label: 'ID' },
            { key: 'name', label: 'Patient Name', render: (v, r) => (
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: '#FDECEA', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 13, color: '#C0392B' }}>{v[0]}</div>
                <span style={{ fontWeight: 500 }}>{v}</span>
              </div>
            )},
            { key: 'age', label: 'Age' },
            { key: 'gender', label: 'Gender' },
            { key: 'blood', label: 'Blood', render: v => <Badge>{v}</Badge> },
            { key: 'phone', label: 'Phone' },
            { key: 'condition', label: 'Condition' },
            { key: 'lastVisit', label: 'Last Visit' },
          ]}
          data={filtered}
          onRow={row => setSelected(row)}
        />
      </Card>

      {selected && <PatientModal patient={selected} onClose={() => setSelected(null)} />}
      {showAdd && <AddPatientModal onClose={() => setShowAdd(false)} onAdd={p => setPatients(prev => [p, ...prev])} />}
    </div>
  );
}
