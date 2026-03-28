import { useState } from "react";
import { Card, Badge, Btn, PageHeader, Table, Input, Select } from "../components/UI";
import { appointments as initialAppts, doctors } from "../data";

const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const dayNames = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

function Calendar({ selected, onSelect, currentMonth, onChangeMonth }) {
  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const first = new Date(year, month, 1).getDay();
  const total = new Date(year, month + 1, 0).getDate();
  const today = new Date();

  const cells = [];
  for (let i = 0; i < first; i++) cells.push(null);
  for (let d = 1; d <= total; d++) cells.push(d);

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <button onClick={() => onChangeMonth(-1)} style={{ background: 'none', border: '1.5px solid #E8E3DC', width: 32, height: 32, borderRadius: 8, cursor: 'pointer', fontSize: 14 }}>‹</button>
        <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: 16 }}>{months[month]} {year}</span>
        <button onClick={() => onChangeMonth(1)} style={{ background: 'none', border: '1.5px solid #E8E3DC', width: 32, height: 32, borderRadius: 8, cursor: 'pointer', fontSize: 14 }}>›</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4 }}>
        {dayNames.map(d => (
          <div key={d} style={{ textAlign: 'center', fontSize: 10, fontWeight: 700, color: '#7A7269', textTransform: 'uppercase', padding: '4px 0', letterSpacing: '0.5px' }}>{d}</div>
        ))}
        {cells.map((d, i) => {
          if (!d) return <div key={i} />;
          const date = new Date(year, month, d);
          const isPast = date < new Date(today.getFullYear(), today.getMonth(), today.getDate());
          const isToday = date.toDateString() === today.toDateString();
          const isSel = selected && date.toDateString() === selected.toDateString();
          const isSun = date.getDay() === 0;
          const disabled = isPast || isSun;
          return (
            <div
              key={i}
              onClick={() => !disabled && onSelect(date)}
              style={{
                aspectRatio: '1',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                borderRadius: 8,
                fontSize: 13,
                cursor: disabled ? 'default' : 'pointer',
                fontWeight: isSel ? 600 : 400,
                background: isSel ? '#C0392B' : isToday ? '#FDECEA' : 'transparent',
                color: isSel ? '#fff' : disabled ? '#D5CFC7' : isToday ? '#C0392B' : '#1A1612',
                border: isToday && !isSel ? '1.5px solid #C0392B' : '1.5px solid transparent',
                transition: 'all 0.15s',
              }}
            >
              {d}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function BookingModal({ onClose, onAdd }) {
  const [step, setStep] = useState(1);
  const [selDoc, setSelDoc] = useState(null);
  const [selDate, setSelDate] = useState(null);
  const [selSlot, setSelSlot] = useState(null);
  const [month, setMonth] = useState(new Date());
  const [form, setForm] = useState({ fname: '', lname: '', phone: '', age: '', gender: '', blood: '', reason: '' });

  const morning = selDoc ? selDoc.slots.filter(s => parseInt(s) < 12) : [];
  const afternoon = selDoc ? selDoc.slots.filter(s => parseInt(s) >= 12) : [];
  const booked = selDoc ? [selDoc.slots[1], selDoc.slots[3]] : [];

  const confirm = () => {
    if (!form.fname || !form.phone) { alert('Please fill name and phone.'); return; }
    const token = 'TKN-' + Math.floor(1000 + Math.random() * 9000);
    onAdd({
      id: 'A' + Date.now(),
      patient: form.fname + ' ' + form.lname,
      doctor: selDoc.name,
      spec: selDoc.spec,
      date: selDate.toISOString().split('T')[0],
      time: selSlot,
      status: 'confirmed',
      fee: selDoc.fee,
      token,
    });
    onClose();
  };

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(26,22,18,0.5)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div style={{ background: '#fff', borderRadius: 20, width: '100%', maxWidth: 700, maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 20px 60px rgba(0,0,0,0.2)' }}>
        {/* Modal header */}
        <div style={{ padding: '22px 28px', borderBottom: '1px solid #E8E3DC', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 22 }}>Book Appointment</div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 22, color: '#7A7269', cursor: 'pointer' }}>×</button>
        </div>
        {/* Steps */}
        <div style={{ display: 'flex', gap: 0, padding: '16px 28px', borderBottom: '1px solid #E8E3DC' }}>
          {['Choose Doctor', 'Date & Time', 'Patient Info'].map((s, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1 }}>
              <div style={{ width: 26, height: 26, borderRadius: '50%', background: step > i+1 ? '#C0392B' : step === i+1 ? '#C0392B' : '#E8E3DC', color: step >= i+1 ? '#fff' : '#7A7269', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 600, flexShrink: 0 }}>
                {step > i+1 ? '✓' : i+1}
              </div>
              <span style={{ fontSize: 13, color: step === i+1 ? '#1A1612' : '#7A7269', fontWeight: step === i+1 ? 500 : 400 }}>{s}</span>
              {i < 2 && <div style={{ flex: 1, height: 2, background: step > i+1 ? '#C0392B' : '#E8E3DC', margin: '0 8px', borderRadius: 2 }} />}
            </div>
          ))}
        </div>

        <div style={{ padding: 28 }}>
          {/* Step 1 */}
          {step === 1 && (
            <div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {doctors.map(d => (
                  <div
                    key={d.id}
                    onClick={() => setSelDoc(d)}
                    style={{
                      border: `1.5px solid ${selDoc?.id === d.id ? '#C0392B' : '#E8E3DC'}`,
                      borderRadius: 12,
                      padding: '14px 18px',
                      display: 'flex', alignItems: 'center', gap: 14,
                      cursor: 'pointer',
                      background: selDoc?.id === d.id ? '#FDECEA' : '#fff',
                      transition: 'all 0.18s',
                    }}
                  >
                    <div style={{ width: 44, height: 44, borderRadius: 10, background: '#F0ECE5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>{d.avatar}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{d.name}</div>
                      <div style={{ fontSize: 12, color: '#7A7269' }}>{d.spec} · {d.exp}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontWeight: 700, fontSize: 15 }}>₹{d.fee}</div>
                      <Badge type={d.avail ? 'success' : 'warning'}>{d.avail ? 'Available' : 'Next avail.'}</Badge>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 20 }}>
                <Btn onClick={() => selDoc ? setStep(2) : alert('Select a doctor')} style={{ width: '100%' }}>Continue →</Btn>
              </div>
            </div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
              <div>
                <Calendar selected={selDate} onSelect={d => { setSelDate(d); setSelSlot(null); }} currentMonth={month} onChangeMonth={dir => setMonth(new Date(month.getFullYear(), month.getMonth() + dir, 1))} />
              </div>
              <div>
                {selDate ? (
                  <>
                    <p style={{ fontSize: 12, fontWeight: 600, color: '#7A7269', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 12 }}>Morning</p>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 7, marginBottom: 16 }}>
                      {morning.map(s => (
                        <div key={s} onClick={() => !booked.includes(s) && setSelSlot(s)}
                          style={{ padding: '9px 4px', textAlign: 'center', borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: booked.includes(s) ? 'default' : 'pointer', border: `1.5px solid ${selSlot === s ? '#C0392B' : booked.includes(s) ? '#F0ECE5' : '#E8E3DC'}`, background: selSlot === s ? '#C0392B' : booked.includes(s) ? '#F5F5F5' : '#fff', color: selSlot === s ? '#fff' : booked.includes(s) ? '#D5CFC7' : '#1A1612', textDecoration: booked.includes(s) ? 'line-through' : 'none', transition: 'all 0.15s' }}>
                          {s}
                        </div>
                      ))}
                    </div>
                    <p style={{ fontSize: 12, fontWeight: 600, color: '#7A7269', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 12 }}>Afternoon</p>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 7 }}>
                      {afternoon.map(s => (
                        <div key={s} onClick={() => !booked.includes(s) && setSelSlot(s)}
                          style={{ padding: '9px 4px', textAlign: 'center', borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: booked.includes(s) ? 'default' : 'pointer', border: `1.5px solid ${selSlot === s ? '#C0392B' : booked.includes(s) ? '#F0ECE5' : '#E8E3DC'}`, background: selSlot === s ? '#C0392B' : booked.includes(s) ? '#F5F5F5' : '#fff', color: selSlot === s ? '#fff' : booked.includes(s) ? '#D5CFC7' : '#1A1612', textDecoration: booked.includes(s) ? 'line-through' : 'none', transition: 'all 0.15s' }}>
                          {s}
                        </div>
                      ))}
                    </div>
                  </>
                ) : <p style={{ color: '#7A7269', fontSize: 14, marginTop: 20 }}>← Select a date first</p>}
              </div>
              <div style={{ gridColumn: '1/-1', display: 'flex', gap: 12 }}>
                <Btn variant="secondary" onClick={() => setStep(1)}>← Back</Btn>
                <Btn onClick={() => selDate && selSlot ? setStep(3) : alert('Select date and time')} style={{ flex: 1 }}>Continue →</Btn>
              </div>
            </div>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <Input label="First Name" placeholder="Rajveer" value={form.fname} onChange={e => setForm(f => ({ ...f, fname: e.target.value }))} />
                <Input label="Last Name" placeholder="Singh" value={form.lname} onChange={e => setForm(f => ({ ...f, lname: e.target.value }))} />
                <Input label="Mobile" placeholder="+91 98765 43210" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
                <Input label="Age" type="number" placeholder="34" value={form.age} onChange={e => setForm(f => ({ ...f, age: e.target.value }))} />
                <Select label="Gender" value={form.gender} onChange={e => setForm(f => ({ ...f, gender: e.target.value }))}>
                  <option value="">Select…</option>
                  <option>Male</option><option>Female</option><option>Other</option>
                </Select>
                <Select label="Blood Group" value={form.blood} onChange={e => setForm(f => ({ ...f, blood: e.target.value }))}>
                  <option value="">Select…</option>
                  <option>A+</option><option>A−</option><option>B+</option><option>B−</option>
                  <option>O+</option><option>O−</option><option>AB+</option><option>AB−</option>
                </Select>
                <div style={{ gridColumn: '1/-1', display: 'flex', flexDirection: 'column', gap: 5 }}>
                  <label style={{ fontSize: 11, fontWeight: 600, color: '#7A7269', textTransform: 'uppercase', letterSpacing: '0.4px' }}>Reason for Visit</label>
                  <textarea
                    placeholder="Briefly describe symptoms…"
                    value={form.reason}
                    onChange={e => setForm(f => ({ ...f, reason: e.target.value }))}
                    style={{ padding: '10px 13px', border: '1.5px solid #E8E3DC', borderRadius: 9, fontSize: 14, background: '#FAF7F2', minHeight: 80, resize: 'vertical', fontFamily: "'DM Sans', sans-serif" }}
                  />
                </div>
              </div>
              {/* Summary */}
              <div style={{ background: '#FAF7F2', borderRadius: 12, padding: '14px 18px', marginTop: 16, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                {[
                  ['Doctor', selDoc?.name], ['Specialty', selDoc?.spec],
                  ['Date', selDate?.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })],
                  ['Time', selSlot], ['Fee', `₹${selDoc?.fee}`],
                ].map(([k, v]) => (
                  <div key={k}>
                    <span style={{ fontSize: 11, color: '#7A7269', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.4px' }}>{k}</span>
                    <div style={{ fontSize: 13, fontWeight: 600, marginTop: 1 }}>{v}</div>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
                <Btn variant="secondary" onClick={() => setStep(2)}>← Back</Btn>
                <Btn onClick={confirm} style={{ flex: 1, background: '#27AE60' }}>✓ Confirm Appointment</Btn>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Appointments() {
  const [appts, setAppts] = useState(initialAppts);
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? appts : appts.filter(a => a.status === filter);

  const statusMap = { confirmed: 'success', waiting: 'warning', pending: 'info', cancelled: 'danger' };

  return (
    <div className="page-enter">
      <PageHeader
        title="Appointments"
        subtitle={`${appts.length} total · ${appts.filter(a => a.status === 'confirmed').length} confirmed`}
        action={<Btn onClick={() => setShowModal(true)}>+ Book Appointment</Btn>}
      />

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        {['all', 'confirmed', 'waiting', 'pending'].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{ padding: '7px 16px', borderRadius: 99, border: `1.5px solid ${filter === f ? '#C0392B' : '#E8E3DC'}`, background: filter === f ? '#C0392B' : '#fff', color: filter === f ? '#fff' : '#7A7269', fontSize: 13, fontWeight: 500, cursor: 'pointer', textTransform: 'capitalize', transition: 'all 0.18s' }}>
            {f === 'all' ? 'All' : f}
          </button>
        ))}
      </div>

      <Card>
        <Table
          columns={[
            { key: 'token', label: 'Token' },
            { key: 'patient', label: 'Patient' },
            { key: 'doctor', label: 'Doctor' },
            { key: 'spec', label: 'Specialty' },
            { key: 'date', label: 'Date' },
            { key: 'time', label: 'Time' },
            { key: 'fee', label: 'Fee', render: v => `₹${v}` },
            { key: 'status', label: 'Status', render: v => <Badge type={statusMap[v] || 'default'}>{v}</Badge> },
          ]}
          data={filtered}
        />
      </Card>

      {showModal && (
        <BookingModal
          onClose={() => setShowModal(false)}
          onAdd={a => setAppts(prev => [a, ...prev])}
        />
      )}
    </div>
  );
}
