import { useState } from "react";
import { StatCard, Card, Badge } from "../components/UI";
import { appointments, patients, medicines } from "../data";

const todayAppts = appointments.slice(0, 3);

export default function Dashboard({ onNav }) {
  const [time] = useState(new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }));

  return (
    <div className="page-enter">
      {/* Top bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
        <div>
          <p style={{ fontSize: 13, color: '#7A7269', marginBottom: 4 }}>Saturday, 28 March 2026 · {time}</p>
          <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 30, fontWeight: 400 }}>
            Good morning, Admin 👋
          </h1>
        </div>
        <button
          onClick={() => onNav('appointments')}
          style={{
            background: '#C0392B', color: '#fff',
            border: 'none', borderRadius: 10,
            padding: '11px 22px', fontSize: 13, fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          + New Appointment
        </button>
      </div>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 28 }}>
        <StatCard icon="📅" label="Today's Appointments" value="12" sub="3 pending check-in" color="#C0392B" bg="#FDECEA" />
        <StatCard icon="👥" label="Total Patients" value="248" sub="+5 this week" color="#2980B9" bg="#EBF5FB" />
        <StatCard icon="🩺" label="Doctors On Duty" value="6" sub="2 on leave" color="#27AE60" bg="#EAFAF1" />
        <StatCard icon="💊" label="Low Stock Alerts" value="2" sub="Reorder needed" color="#D68910" bg="#FEF9E7" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22 }}>

        {/* Today's Appointments */}
        <Card>
          <div style={{ padding: '20px 22px', borderBottom: '1px solid #F0ECE5', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 18 }}>Today's Queue</div>
            <button onClick={() => onNav('appointments')} style={{ background: 'none', border: 'none', color: '#C0392B', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>View all →</button>
          </div>
          <div style={{ padding: '12px 0' }}>
            {todayAppts.map((a, i) => (
              <div key={a.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 22px', borderBottom: i < todayAppts.length - 1 ? '1px solid #F5F2EE' : 'none' }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: '#F0ECE5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, flexShrink: 0 }}>
                  {i === 0 ? '👩' : i === 1 ? '👨' : '👦'}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 500 }}>{a.patient}</div>
                  <div style={{ fontSize: 12, color: '#7A7269' }}>{a.doctor} · {a.time}</div>
                </div>
                <Badge type={a.status === 'confirmed' ? 'success' : a.status === 'waiting' ? 'warning' : 'info'}>{a.status}</Badge>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Actions */}
        <Card>
          <div style={{ padding: '20px 22px', borderBottom: '1px solid #F0ECE5' }}>
            <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 18 }}>Quick Actions</div>
          </div>
          <div style={{ padding: 20, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {[
              { icon: '📅', label: 'Book Appointment', page: 'appointments', bg: '#FDECEA', color: '#C0392B' },
              { icon: '👥', label: 'Add Patient', page: 'patients', bg: '#EBF5FB', color: '#2980B9' },
              { icon: '💊', label: 'Pharmacy', page: 'pharmacy', bg: '#EAFAF1', color: '#27AE60' },
              { icon: '₹', label: 'New Bill', page: 'billing', bg: '#FEF9E7', color: '#D68910' },
              { icon: '🚨', label: 'Emergency', page: 'emergency', bg: '#FDE9E9', color: '#E74C3C' },
              { icon: '🩺', label: 'Doctors', page: 'doctors', bg: '#F5F0FF', color: '#8E44AD' },
            ].map(a => (
              <button
                key={a.page}
                onClick={() => onNav(a.page)}
                style={{
                  background: a.bg,
                  border: 'none',
                  borderRadius: 12,
                  padding: '14px 16px',
                  display: 'flex', alignItems: 'center', gap: 10,
                  cursor: 'pointer',
                  transition: 'transform 0.15s',
                  textAlign: 'left',
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <span style={{ fontSize: 20 }}>{a.icon}</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: a.color }}>{a.label}</span>
              </button>
            ))}
          </div>
        </Card>

        {/* Low stock */}
        <Card>
          <div style={{ padding: '20px 22px', borderBottom: '1px solid #F0ECE5', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 18 }}>Low Stock Alert 🔴</div>
            <button onClick={() => onNav('pharmacy')} style={{ background: 'none', border: 'none', color: '#C0392B', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>Manage →</button>
          </div>
          <div style={{ padding: '8px 0' }}>
            {medicines.filter(m => m.low).map((m, i) => (
              <div key={m.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 22px', borderBottom: '1px solid #F5F2EE' }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 500 }}>{m.name}</div>
                  <div style={{ fontSize: 12, color: '#7A7269' }}>{m.supplier}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: '#C0392B' }}>{m.stock} left</div>
                  <Badge type="danger">Reorder</Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent patients */}
        <Card>
          <div style={{ padding: '20px 22px', borderBottom: '1px solid #F0ECE5', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 18 }}>Recent Patients</div>
            <button onClick={() => onNav('patients')} style={{ background: 'none', border: 'none', color: '#C0392B', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>View all →</button>
          </div>
          <div style={{ padding: '8px 0' }}>
            {patients.slice(0, 4).map((p, i) => (
              <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 22px', borderBottom: '1px solid #F5F2EE' }}>
                <div style={{ width: 34, height: 34, borderRadius: 8, background: '#F0ECE5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, color: '#7A7269' }}>
                  {p.name[0]}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{p.name}</div>
                  <div style={{ fontSize: 12, color: '#7A7269' }}>{p.condition}</div>
                </div>
                <Badge type="default">{p.blood}</Badge>
              </div>
            ))}
          </div>
        </Card>

      </div>
    </div>
  );
}
