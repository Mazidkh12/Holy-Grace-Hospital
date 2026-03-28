export const theme = {
  cream: '#FAF7F2',
  ink: '#1A1612',
  muted: '#7A7269',
  accent: '#C0392B',
  accentLight: '#FDECEA',
  accentMid: '#E8674D',
  green: '#2ECC71',
  greenBg: '#EAFAF1',
  greenDark: '#27AE60',
  amber: '#F39C12',
  amberBg: '#FEF9E7',
  blue: '#2980B9',
  blueBg: '#EBF5FB',
  border: '#E8E3DC',
  card: '#FFFFFF',
  tagBg: '#F0ECE5',
  shadow: '0 2px 20px rgba(26,22,18,0.07)',
  shadowLg: '0 8px 40px rgba(26,22,18,0.13)',
};

export const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'DM Sans', sans-serif;
    background: #FAF7F2;
    color: #1A1612;
    min-height: 100vh;
  }

  ::-webkit-scrollbar { width: 6px; height: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: #D5CFC7; border-radius: 3px; }

  button { cursor: pointer; font-family: 'DM Sans', sans-serif; }
  input, select, textarea { font-family: 'DM Sans', sans-serif; }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes slideIn {
    from { opacity: 0; transform: translateX(-12px); }
    to   { opacity: 1; transform: translateX(0); }
  }

  .page-enter { animation: fadeIn 0.3s ease forwards; }
`;
