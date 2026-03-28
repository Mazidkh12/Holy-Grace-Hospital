export function Card({ children, style = {} }) {
  return (
    <div style={{
      background: '#fff',
      borderRadius: 16,
      border: '1px solid #E8E3DC',
      boxShadow: '0 2px 20px rgba(26,22,18,0.07)',
      ...style
    }}>
      {children}
    </div>
  );
}

export function StatCard({ icon, label, value, sub, color = '#C0392B', bg = '#FDECEA' }) {
  return (
    <div style={{
      background: '#fff',
      borderRadius: 14,
      border: '1px solid #E8E3DC',
      padding: '20px 22px',
      display: 'flex',
      alignItems: 'flex-start',
      gap: 14,
      boxShadow: '0 2px 12px rgba(26,22,18,0.06)',
    }}>
      <div style={{
        width: 44, height: 44,
        borderRadius: 12,
        background: bg,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 20, flexShrink: 0,
      }}>{icon}</div>
      <div>
        <div style={{ fontSize: 11, fontWeight: 600, color: '#7A7269', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 4 }}>{label}</div>
        <div style={{ fontSize: 26, fontFamily: "'DM Serif Display', serif", color: '#1A1612', lineHeight: 1 }}>{value}</div>
        {sub && <div style={{ fontSize: 12, color: '#7A7269', marginTop: 4 }}>{sub}</div>}
      </div>
    </div>
  );
}

export function Badge({ children, type = 'default' }) {
  const styles = {
    default:   { bg: '#F0ECE5', color: '#7A7269' },
    success:   { bg: '#EAFAF1', color: '#27AE60' },
    warning:   { bg: '#FEF9E7', color: '#D68910' },
    danger:    { bg: '#FDECEA', color: '#C0392B' },
    info:      { bg: '#EBF5FB', color: '#2980B9' },
  };
  const s = styles[type] || styles.default;
  return (
    <span style={{
      background: s.bg, color: s.color,
      fontSize: 11, fontWeight: 600,
      padding: '3px 10px', borderRadius: 99,
      textTransform: 'capitalize',
      letterSpacing: '0.3px',
    }}>{children}</span>
  );
}

export function Btn({ children, onClick, variant = 'primary', style = {}, disabled = false }) {
  const base = {
    padding: '10px 22px',
    borderRadius: 10,
    fontSize: 13, fontWeight: 600,
    border: 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'all 0.18s',
    opacity: disabled ? 0.5 : 1,
    ...style
  };
  const variants = {
    primary:   { background: '#C0392B', color: '#fff' },
    secondary: { background: '#fff', color: '#7A7269', border: '1.5px solid #E8E3DC' },
    success:   { background: '#2ECC71', color: '#fff' },
    ghost:     { background: 'transparent', color: '#C0392B', border: '1.5px solid #C0392B' },
  };
  return (
    <button
      onClick={disabled ? undefined : onClick}
      style={{ ...base, ...variants[variant] }}
      onMouseEnter={e => { if (!disabled && variant === 'primary') e.currentTarget.style.background = '#a93226'; }}
      onMouseLeave={e => { if (!disabled && variant === 'primary') e.currentTarget.style.background = '#C0392B'; }}
    >
      {children}
    </button>
  );
}

export function PageHeader({ title, subtitle, action }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
      <div>
        <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 28, fontWeight: 400, marginBottom: 4 }}>{title}</h1>
        {subtitle && <p style={{ fontSize: 14, color: '#7A7269' }}>{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function Table({ columns, data, onRow }) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #E8E3DC' }}>
            {columns.map(col => (
              <th key={col.key} style={{ padding: '10px 14px', textAlign: 'left', fontSize: 11, fontWeight: 600, color: '#7A7269', textTransform: 'uppercase', letterSpacing: '0.5px', whiteSpace: 'nowrap' }}>
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr
              key={i}
              onClick={() => onRow && onRow(row)}
              style={{
                borderBottom: '1px solid #F0ECE5',
                cursor: onRow ? 'pointer' : 'default',
                transition: 'background 0.15s',
              }}
              onMouseEnter={e => { if (onRow) e.currentTarget.style.background = '#FAF7F2'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
            >
              {columns.map(col => (
                <td key={col.key} style={{ padding: '13px 14px', whiteSpace: 'nowrap' }}>
                  {col.render ? col.render(row[col.key], row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Input({ label, ...props }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
      {label && <label style={{ fontSize: 11, fontWeight: 600, color: '#7A7269', textTransform: 'uppercase', letterSpacing: '0.4px' }}>{label}</label>}
      <input {...props} style={{
        padding: '10px 13px',
        border: '1.5px solid #E8E3DC',
        borderRadius: 9,
        fontSize: 14,
        color: '#1A1612',
        background: '#FAF7F2',
        outline: 'none',
        width: '100%',
        ...props.style,
      }}
      onFocus={e => e.target.style.borderColor = '#C0392B'}
      onBlur={e => e.target.style.borderColor = '#E8E3DC'}
      />
    </div>
  );
}

export function Select({ label, children, ...props }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
      {label && <label style={{ fontSize: 11, fontWeight: 600, color: '#7A7269', textTransform: 'uppercase', letterSpacing: '0.4px' }}>{label}</label>}
      <select {...props} style={{
        padding: '10px 13px',
        border: '1.5px solid #E8E3DC',
        borderRadius: 9,
        fontSize: 14,
        color: '#1A1612',
        background: '#FAF7F2',
        outline: 'none',
        ...props.style,
      }}>
        {children}
      </select>
    </div>
  );
}
