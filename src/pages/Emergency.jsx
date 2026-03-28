import { useState, useEffect } from "react";
import { Card, Badge, Btn, PageHeader, StatCard } from "../components/UI";

const initialCases = [
  { id: 'EM001', patient: 'Unknown Male', type: 'Cardiac Arrest', priority: 'critical', time: '08:14', status: 'in-treatment', doctor: 'Dr. Harjot Singh', bed: 'ER-1' },
  { id: 'EM002', patient: 'Gurpreet Kaur', type: 'Fracture - Left Leg', priority: 'moderate', time: '09:02', status: 'waiting', doctor: 'Dr. Vikram Malhotra', bed: 'ER-3' },
  { id: 'EM003', patient: 'Child (7 yrs)', type: 'High Fever 104°F', priority: 'high', time: '09:45', status: 'admitted', doctor: 'Dr. Priya Sharma', bed: 'ER-2' },
];

const beds = [
  { id: 'ER-1', status: 'occupied', patient: 'Unknown Male' },
  { id: 'ER-2', status: 'occupied', patient: 'Child (7 yrs)' },
  { id: 'ER-3', status: 'occupied', patient: 'Gurpreet Kaur' },
  { id: 'ER-4', status: 'available' },
  { id: 'ER-5', status: 'available' },
  { id: 'ER-6', status: 'maintenance' },
];

const priorityColors = {
  critical: { bg: '#FDECEA', color: '#C0392B', border: '#F5B7B1' },
  high:     { bg: '#FEF9E7', color: '#D68910', border: '#FAD7A0' },
  moderate: { bg: '#EBF5FB', color: '#2980B9', border: '#AED6F1' },
};

function SOSModal({ onClose, onAdd }) {
  const [form, setForm] = useState({ patient: '', type: '', priority: 'high', notes: '' });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(192,57,43,0.15)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div style={{ background: '#fff', borderRadius: 20, width: '100%', maxWidth: 460, boxShadow: '0 20px 60px rgba(0,0,0,0.2)', border: '2px solid #C0392B' }}>
        <div style={{ background: '#C0392B', padding: '22px 28px', borderRadius: '18px 18px 0 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 22, color: '#fff' }}>🚨 New Emergency</div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.7)', fontSize: 22, cursor: 'pointer' }}>×</button>
        </div>
        <div style={{ padding: 28 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[
              ['Patient Name', 'patient', 'text', 'Unknown / Name'],
              ['Emergency Type', 'type', 'text', 'e.g. Cardiac Arrest, Fracture…'],
            ].map(([lbl, key, type, ph]) => (
              <div key={key}>
                <label style={{ fontSize: 11, fontWeight: 600, color: '#7A7269', textTransform: 'uppercase', letterSpacing: '0.4px', display: 'block', marginBottom: 5 }}>{lbl}</label>
                <input type={type} placeholder={ph} value={form[key]} onChange={e => set(key, e.target.value)} style={{ width: '100%', padding: '10px 13px', border: '1.5px solid #E8E3DC', borderRadius: 9, fontSize: 14, background: '#FAF7F2', outline: 'none', fontFamily: "'DM Sans', sans-serif" }} />
              </div>
            ))}
            <div>
              <label style={{ fontSize: 11, fontWeight: 600, color: '#7A7269', textTransform: 'uppercase', letterSpacing: '0.4px', display: 'block', marginBottom: 5 }}>Priority</label>
              <div style={{ display: 'flex', gap: 8 }}>
                {['critical', 'high', 'moderate'].map(p => {
                  const c = priorityColors[p];
                  return (
                    <button key={p} onClick={() => set('priority', p)} style={{ flex: 1, padding: '9px', borderRadius: 9, border: `1.5px solid ${form.priority === p ? c.color : '#E8E3DC'}`, background: form.priority === p ? c.bg : '#fff', color: form.priority === p ? c.color : '#7A7269', fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 13, cursor: 'pointer', textTransform: 'capitalize', transition: 'all 0.15s' }}>
                      {p}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
            <Btn variant="secondary" onClick={onClose} style={{ flex: 1 }}>Cancel</Btn>
            <Btn onClick={() => {
              if (!form.type) { alert('Emergency type required'); return; }
              onAdd({ id: 'EM' + Date.now(), ...form, time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }), status: 'waiting', doctor: '—', bed: '—' });
              onClose();
            }} style={{ flex: 1, background: '#C0392B' }}>🚨 Register Emergency</Btn>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Emergency() {
  const [cases, setCases] = useState(initialCases);
  const [showSOS, setShowSOS] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setTick(v => v + 1), 1000);
    return () => clearInterval(t);
  }, []);

  const time = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  return (
    <div className="page-enter">
      {/* Header with live clock */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
        <div>
          <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 28, fontWeight: 400, marginBottom: 4 }}>Emergency Unit</h1>
          <p style={{ fontSize: 14, color: '#7A7269' }}>Real-time emergency case management</p>
        </div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <div style={{ background: '#FDECEA', border: '1px solid #F5B7B1', borderRadius: 12, padding: '10px 18px', textAlign: 'center' }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: '#7A7269', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Live Time</div>
            <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 20, color: '#C0392B' }}>{time}</div>
          </div>
          <button
            onClick={() => setShowSOS(true)}
            style={{
              background: '#C0392B',
              color: '#fff',
              border: 'none',
              borderRadius: 12,
              padding: '14px 24px',
              fontSize: 15,
              fontWeight: 700,
              cursor: 'pointer',
              animation: 'pulse 2s infinite',
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            🚨 New Emergency
          </button>
        </div>
      </div>

      <style>{`@keyframes pulse { 0%,100%{box-shadow:0 0 0 0 rgba(192,57,43,0.4)} 50%{box-shadow:0 0 0 8px rgba(192,57,43,0)} }`}</style>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 24 }}>
        <StatCard icon="🚨" label="Active Cases" value={cases.length} bg="#FDECEA" color="#C0392B" />
        <StatCard icon="🛏️" label="Available Beds" value={beds.filter(b => b.status === 'available').length} bg="#EAFAF1" color="#27AE60" />
        <StatCard icon="⚠️" label="Critical" value={cases.filter(c => c.priority === 'critical').length} bg="#FDECEA" color="#E74C3C" />
        <StatCard icon="🚑" label="Ambulance On-Call" value="2" bg="#EBF5FB" color="#2980B9" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 22 }}>

        {/* Cases list */}
        <div>
          <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 18, marginBottom: 14 }}>Active Cases</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {cases.map(c => {
              const pc = priorityColors[c.priority] || priorityColors.moderate;
              return (
                <div key={c.id} style={{ background: '#fff', border: `1.5px solid ${pc.border}`, borderRadius: 14, padding: '16px 20px', display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                  <div style={{ background: pc.bg, borderRadius: 10, padding: '10px 14px', textAlign: 'center', flexShrink: 0 }}>
                    <div style={{ fontSize: 10, fontWeight: 700, color: pc.color, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{c.priority}</div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: pc.color, marginTop: 2 }}>{c.bed}</div>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div style={{ fontWeight: 600, fontSize: 15 }}>{c.patient}</div>
                      <Badge type={c.status === 'in-treatment' ? 'success' : c.status === 'waiting' ? 'danger' : 'warning'}>{c.status}</Badge>
                    </div>
                    <div style={{ fontSize: 13, color: '#7A7269', marginTop: 3 }}>{c.type}</div>
                    <div style={{ display: 'flex', gap: 14, marginTop: 8 }}>
                      <span style={{ fontSize: 12, color: '#7A7269' }}>🕐 {c.time}</span>
                      <span style={{ fontSize: 12, color: '#7A7269' }}>🩺 {c.doctor}</span>
                      <span style={{ fontSize: 12, color: '#7A7269' }}>ID: {c.id}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bed status */}
        <div>
          <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 18, marginBottom: 14 }}>ER Bed Status</div>
          <Card>
            <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {beds.map(bed => (
                <div key={bed.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px', borderRadius: 10, background: bed.status === 'available' ? '#EAFAF1' : bed.status === 'maintenance' ? '#FEF9E7' : '#FDECEA', border: `1px solid ${bed.status === 'available' ? '#A9DFBF' : bed.status === 'maintenance' ? '#FAD7A0' : '#F5B7B1'}` }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{bed.id}</div>
                    {bed.patient && <div style={{ fontSize: 12, color: '#7A7269', marginTop: 1 }}>{bed.patient}</div>}
                  </div>
                  <Badge type={bed.status === 'available' ? 'success' : bed.status === 'maintenance' ? 'warning' : 'danger'}>
                    {bed.status}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>

          {/* Ambulance */}
          <div style={{ marginTop: 18 }}>
            <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 18, marginBottom: 14 }}>Ambulance</div>
            <Card>
              <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  { id: 'AMB-01', status: 'available', driver: 'Gurjeet Singh' },
                  { id: 'AMB-02', status: 'on-call', driver: 'Manjit Kumar' },
                  { id: 'AMB-03', status: 'available', driver: 'Rajesh Verma' },
                ].map(a => (
                  <div key={a.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', borderRadius: 10, background: '#FAF7F2', border: '1px solid #E8E3DC' }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 13 }}>{a.id}</div>
                      <div style={{ fontSize: 12, color: '#7A7269' }}>{a.driver}</div>
                    </div>
                    <Badge type={a.status === 'available' ? 'success' : 'warning'}>{a.status}</Badge>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>

      {showSOS && <SOSModal onClose={() => setShowSOS(false)} onAdd={c => setCases(prev => [c, ...prev])} />}
    </div>
  );
}
