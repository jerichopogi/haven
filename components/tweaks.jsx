// Tweaks panel wiring

function TweaksPanel({ open, tweaks, setTweak, onClose }) {
  if (!open) return null;
  const row = (label, children) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 14 }}>
      <div style={{ fontSize: 11, letterSpacing: 1, color: 'var(--ink-3)', fontFamily: 'Geist Mono, monospace', textTransform: 'uppercase' }}>{label}</div>
      {children}
    </div>
  );
  const seg = (key, options) => (
    <div style={{ display: 'flex', gap: 4, padding: 3, background: 'var(--paper)', borderRadius: 10, border: '1px solid var(--line)' }}>
      {options.map(o => (
        <button key={o.v} onClick={() => setTweak(key, o.v)} style={{
          flex: 1, padding: '6px 8px', borderRadius: 7, fontSize: 12, fontWeight: 500,
          background: tweaks[key] === o.v ? 'var(--ink)' : 'transparent',
          color: tweaks[key] === o.v ? 'white' : 'var(--ink-2)',
        }}>{o.l}</button>
      ))}
    </div>
  );

  return (
    <div style={{
      position: 'fixed', bottom: 20, right: 20, zIndex: 100,
      width: 300, background: 'white', borderRadius: 16,
      border: '1px solid var(--line)',
      boxShadow: '0 20px 60px -20px rgba(20,30,60,0.3), 0 4px 12px rgba(0,0,0,0.08)',
      padding: 16,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <div className="serif" style={{ fontSize: 22, color: 'var(--ink)' }}>Tweaks</div>
        <button onClick={onClose}><Icon name="close" size={16} color="var(--ink-3)" /></button>
      </div>
      {row('Primary color', seg('primary', [
        { v: 'slate', l: 'Slate' },
        { v: 'sage', l: 'Sage' },
        { v: 'terracotta', l: 'Clay' },
        { v: 'ink', l: 'Mono' },
      ]))}
      {row('Theme', seg('theme', [
        { v: 'light', l: 'Light' },
        { v: 'dark', l: 'Dark' },
      ]))}
      {row('Map style', seg('map', [
        { v: 'topo', l: 'Topo' },
        { v: 'grid', l: 'Grid' },
        { v: 'solid', l: 'Solid' },
        { v: 'sat', l: 'Sat' },
      ]))}
      {row('Card density', seg('density', [
        { v: 'compact', l: 'Compact' },
        { v: 'comfortable', l: 'Balanced' },
        { v: 'rich', l: 'Rich' },
      ]))}
    </div>
  );
}

Object.assign(window, { TweaksPanel });
