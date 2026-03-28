import { useState } from "react";

const navItems = [
  { id: 'dashboard',    icon: '◉', label: 'Dashboard' },
  { id: 'appointments', icon: '📅', label: 'Appointments' },
  { id: 'patients',     icon: '👥', label: 'Patients' },
  { id: 'doctors',      icon: '🩺', label: 'Doctors' },
  { id: 'pharmacy',     icon: '💊', label: 'Pharmacy' },
  { id: 'billing',      icon: '₹',  label: 'Billing' },
  { id: 'emergency',    icon: '🚨', label: 'Emergency' },
];

export default function Sidebar({ current, onNav }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside style={{
      width: collapsed ? 64 : 220,
      background: '#1A1612',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      transition: 'width 0.25s ease',
      flexShrink: 0,
      position: 'sticky',
      top: 0,
      zIndex: 10,
    }}>
      {/* Logo */}
      <div style={{
        padding: collapsed ? '22px 0' : '22px 20px',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: collapsed ? 'center' : 'space-between',
        gap: 10,
      }}>
        {!collapsed && (
          <div>
            <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 18, color: '#FAF7F2', lineHeight: 1.2 }}>
              HolyGrace<span style={{ color: '#E8674D' }}>Hospital</span>
            </div>
            <div style={{ fontSize: 10, color: 'rgba(250,247,242,0.4)', marginTop: 2 }}>Anjanshaheed, Azamgarh</div>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          style={{
            background: 'rgba(255,255,255,0.06)',
            border: 'none',
            color: 'rgba(250,247,242,0.5)',
            width: 28, height: 28,
            borderRadius: 6,
            fontSize: 12,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          {collapsed ? '›' : '‹'}
        </button>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '12px 0' }}>
        {navItems.map(item => {
          const active = current === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNav(item.id)}
              title={collapsed ? item.label : ''}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: collapsed ? '12px 0' : '11px 20px',
                justifyContent: collapsed ? 'center' : 'flex-start',
                background: active ? 'rgba(232,103,77,0.15)' : 'transparent',
                borderLeft: active ? '3px solid #E8674D' : '3px solid transparent',
                border: 'none',
                color: active ? '#FAF7F2' : 'rgba(250,247,242,0.45)',
                fontSize: 14,
                fontWeight: active ? 500 : 400,
                transition: 'all 0.18s',
                cursor: 'pointer',
              }}
              onMouseEnter={e => { if (!active) e.currentTarget.style.color = 'rgba(250,247,242,0.75)'; }}
              onMouseLeave={e => { if (!active) e.currentTarget.style.color = 'rgba(250,247,242,0.45)'; }}
            >
              <span style={{ fontSize: 16, flexShrink: 0 }}>{item.icon}</span>
              {!collapsed && <span>{item.label}</span>}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      {!collapsed && (
        <div style={{
          padding: '16px 20px',
          borderTop: '1px solid rgba(255,255,255,0.08)',
          fontSize: 12,
          color: 'rgba(250,247,242,0.3)',
        }}>
          v1.0 · Staff Portal
        </div>
      )}
    </aside>
  );
}
