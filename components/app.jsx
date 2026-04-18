// App shell — View 1 for now, with desktop + mobile inset

const PRIMARY_PALETTES = {
  slate:      { p: 'oklch(0.42 0.055 245)', ink: 'oklch(0.28 0.05 245)', soft: 'oklch(0.94 0.015 245)' },
  sage:       { p: 'oklch(0.48 0.055 155)', ink: 'oklch(0.32 0.055 155)', soft: 'oklch(0.95 0.02 150)' },
  terracotta: { p: 'oklch(0.55 0.105 35)',  ink: 'oklch(0.38 0.09 35)',   soft: 'oklch(0.95 0.025 45)' },
  ink:        { p: 'oklch(0.2 0.01 245)',   ink: 'oklch(0.14 0.01 245)',  soft: 'oklch(0.95 0.003 245)' },
};

function applyTheme(tweaks) {
  const pal = PRIMARY_PALETTES[tweaks.primary] || PRIMARY_PALETTES.slate;
  const root = document.documentElement;
  root.style.setProperty('--primary', pal.p);
  root.style.setProperty('--primary-ink', pal.ink);
  root.style.setProperty('--primary-soft', pal.soft);

  if (tweaks.theme === 'dark') {
    root.style.setProperty('--paper', 'oklch(0.18 0.01 245)');
    root.style.setProperty('--surface', 'oklch(0.22 0.012 245)');
    root.style.setProperty('--ink', 'oklch(0.96 0.005 245)');
    root.style.setProperty('--ink-2', 'oklch(0.78 0.008 245)');
    root.style.setProperty('--ink-3', 'oklch(0.55 0.01 245)');
    root.style.setProperty('--line', 'oklch(0.3 0.012 245)');
    root.style.setProperty('--line-2', 'oklch(0.26 0.012 245)');
  } else {
    root.style.setProperty('--paper', 'oklch(0.985 0.003 85)');
    root.style.setProperty('--surface', '#ffffff');
    root.style.setProperty('--ink', 'oklch(0.18 0.01 245)');
    root.style.setProperty('--ink-2', 'oklch(0.38 0.008 245)');
    root.style.setProperty('--ink-3', 'oklch(0.58 0.006 245)');
    root.style.setProperty('--line', 'oklch(0.91 0.006 245)');
    root.style.setProperty('--line-2', 'oklch(0.95 0.005 245)');
  }
}

function App() {
  const [tweaks, setTweaks] = React.useState(() => ({ ...window.__TWEAKS }));
  const [editMode, setEditMode] = React.useState(false);
  const [activeId, setActiveId] = React.useState('v1');

  React.useEffect(() => { applyTheme(tweaks); }, [tweaks]);

  // Host edit-mode protocol
  React.useEffect(() => {
    const onMsg = e => {
      const d = e.data || {};
      if (d.type === '__activate_edit_mode') setEditMode(true);
      if (d.type === '__deactivate_edit_mode') setEditMode(false);
    };
    window.addEventListener('message', onMsg);
    window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);

  const setTweak = (k, v) => {
    setTweaks(t => {
      const next = { ...t, [k]: v };
      window.parent.postMessage({ type: '__edit_mode_set_keys', edits: { [k]: v } }, '*');
      return next;
    });
  };

  return (
    <div data-screen-label="01 Discovery" style={{
      minHeight: '100vh', background: 'var(--paper)',
      display: 'flex', flexDirection: 'column',
    }}>
      {/* Workspace label */}
      <WorkspaceLabel />

      {/* Desktop app window */}
      <div style={{
        width: 1380, height: 880, margin: '24px auto 40px',
        display: 'flex', flexDirection: 'column',
        background: 'var(--surface)', borderRadius: 18,
        border: '1px solid var(--line)', overflow: 'hidden',
        boxShadow: '0 30px 80px -30px rgba(20,30,60,0.25), 0 1px 3px rgba(0,0,0,0.04)',
      }}>
        <WindowChrome />
        <div style={{ flex: 1, overflow: 'hidden' }}>
          <Discovery
            activeId={activeId}
            setActiveId={setActiveId}
            density={tweaks.density}
          />
        </div>
      </div>

      {/* Mobile inset */}
      <MobileInset activeId={activeId} setActiveId={setActiveId} density={tweaks.density} />

      <Footer />

      <TweaksPanel open={editMode} tweaks={tweaks} setTweak={setTweak} onClose={() => setEditMode(false)} />
    </div>
  );
}

function WorkspaceLabel() {
  return (
    <React.Fragment>
    <div style={{
      maxWidth: 1380, margin: '32px auto 0', padding: '0 24px',
      display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 40,
    }}>
      <div style={{ flex: '1 1 auto', minWidth: 0, maxWidth: 780 }}>
        <div style={{ fontFamily: 'Geist Mono, monospace', fontSize: 11, letterSpacing: 2, color: 'var(--ink-3)', textTransform: 'uppercase' }}>
          View 01 · Discovery Dashboard
        </div>
        <h1 className="serif" style={{ margin: '6px 0 0', fontSize: 42, lineHeight: 1.05, color: 'var(--ink)' }}>
          Find a <em>quiet</em> place to work, right now.
        </h1>
      </div>
      <div style={{
        display: 'flex', gap: 6, alignItems: 'center',
        flexShrink: 0, paddingTop: 6, flexWrap: 'wrap', justifyContent: 'flex-end',
      }}>
        <Chip tone="good">Live data</Chip>
        <Chip tone="neutral">Desktop · 1440</Chip>
        <Chip tone="neutral">Mobile · 390</Chip>
      </div>
    </div>
    <p style={{
      maxWidth: 1380, margin: '10px auto 0', padding: '0 24px',
      fontSize: 14, color: 'var(--ink-2)', lineHeight: 1.5,
      maxInlineSize: 720,
    }}>
      Split map + list, live crowdsourced vibe data, intuitive semantic color for the three signals that matter most: noise, Wi-Fi, outlets.
    </p>
    </React.Fragment>
  );
}

function Chip({ children, tone = 'neutral' }) {
  const bg = tone === 'good' ? 'var(--good-soft)' : 'var(--paper)';
  const fg = tone === 'good' ? 'var(--good)' : 'var(--ink-2)';
  const bd = tone === 'good' ? 'transparent' : 'var(--line)';
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '5px 10px', borderRadius: 999,
      background: bg, color: fg, border: `1px solid ${bd}`,
      fontFamily: 'Geist Mono, monospace', fontSize: 10, letterSpacing: 1, textTransform: 'uppercase',
    }}>
      {tone === 'good' && <span style={{ width: 6, height: 6, borderRadius: 999, background: 'var(--good)' }} />}
      {children}
    </span>
  );
}

function WindowChrome() {
  return (
    <div style={{
      height: 34, display: 'flex', alignItems: 'center', gap: 8,
      padding: '0 14px', borderBottom: '1px solid var(--line)',
      background: 'var(--paper)',
    }}>
      <div style={{ display: 'flex', gap: 6 }}>
        <div style={{ width: 11, height: 11, borderRadius: 999, background: '#FF5F57' }} />
        <div style={{ width: 11, height: 11, borderRadius: 999, background: '#FEBC2E' }} />
        <div style={{ width: 11, height: 11, borderRadius: 999, background: '#28C840' }} />
      </div>
      <div style={{ flex: 1, textAlign: 'center', fontSize: 12, color: 'var(--ink-3)', fontWeight: 500 }}>
        haven.app — Discovery
      </div>
      <div style={{ width: 52 }} />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Mobile inset — same View 1, stacked

function MobileInset({ activeId, setActiveId, density }) {
  return (
    <div style={{
      display: 'grid', gridTemplateColumns: '1fr 402px 1fr',
      maxWidth: 1380, margin: '0 auto', padding: '0 24px 60px',
      gap: 32, alignItems: 'start',
    }}>
      <MobileAnnotation side="left" />

      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <IOSDevice title={undefined}>
          <MobileDiscovery activeId={activeId} setActiveId={setActiveId} density={density} />
        </IOSDevice>
      </div>

      <MobileAnnotation side="right" />
    </div>
  );
}

function MobileAnnotation({ side }) {
  const items = side === 'left' ? [
    { k: 'Search + filters', v: 'Horizontal scroll, one-tap semantic pills.' },
    { k: 'Split layout', v: 'Map peeks from the top; list is the primary surface on mobile.' },
  ] : [
    { k: 'Live vibe', v: 'Same badge system as desktop — colors read fast.' },
    { k: 'Check-in FAB', v: 'Persistent, encourages contribution in the moment.' },
  ];
  return (
    <div style={{ paddingTop: 80, display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div style={{ fontFamily: 'Geist Mono, monospace', fontSize: 10, letterSpacing: 2, color: 'var(--ink-3)', textTransform: 'uppercase' }}>
        Mobile · 390 × 844
      </div>
      {items.map(it => (
        <div key={it.k} style={{
          paddingLeft: 12, borderLeft: '2px solid var(--primary)',
        }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>{it.k}</div>
          <div style={{ fontSize: 13, color: 'var(--ink-2)', marginTop: 2, lineHeight: 1.5 }}>{it.v}</div>
        </div>
      ))}
    </div>
  );
}

function MobileDiscovery({ activeId, setActiveId, density }) {
  const [filters, setFilters] = React.useState(['quiet', 'wifi']);
  const toggle = id => setFilters(fs => fs.includes(id) ? fs.filter(x => x !== id) : [...fs, id]);
  const mapStyle = window.__TWEAKS.map || 'topo';
  const pins = VENUES.slice(0, 4).map(v => ({ id: v.id, lat: v.lat, lng: v.lng, venue: v }));

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: 'var(--paper)' }}>
      {/* mobile top bar */}
      <div style={{
        padding: '56px 16px 10px', display: 'flex', alignItems: 'center', gap: 10,
        background: 'var(--surface)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <HavenMark />
        </div>
        <div style={{ flex: 1, position: 'relative' }}>
          <Icon name="search" size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} color="var(--ink-3)" />
          <input placeholder="Search spots" style={{
            width: '100%', height: 36, borderRadius: 999,
            border: '1px solid var(--line)', background: 'var(--paper)',
            padding: '0 14px 0 34px', fontSize: 13, color: 'var(--ink)',
          }} />
        </div>
        <div style={{
          width: 32, height: 32, borderRadius: 999,
          background: 'linear-gradient(135deg, oklch(0.75 0.09 35), oklch(0.65 0.12 20))',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'white', fontSize: 11, fontWeight: 600,
        }}>MV</div>
      </div>

      {/* filter pills */}
      <div style={{
        display: 'flex', gap: 6, padding: '8px 16px 12px',
        overflow: 'auto', background: 'var(--surface)', borderBottom: '1px solid var(--line)',
      }} className="hide-scrollbar">
        {FILTERS.slice(0, 6).map(f => {
          const on = filters.includes(f.id);
          return (
            <button key={f.id} onClick={() => toggle(f.id)} style={{
              display: 'flex', alignItems: 'center', gap: 5,
              padding: '6px 11px', borderRadius: 999,
              border: `1px solid ${on ? 'var(--primary-ink)' : 'var(--line)'}`,
              background: on ? 'var(--primary-ink)' : 'white',
              color: on ? 'white' : 'var(--ink-2)',
              fontSize: 12, fontWeight: 500, whiteSpace: 'nowrap',
            }}>
              <Icon name={f.icon} size={12} />
              {f.label}
            </button>
          );
        })}
      </div>

      {/* map strip */}
      <div style={{ position: 'relative', height: 220, borderBottom: '1px solid var(--line)' }}>
        <MapPlaceholder style={mapStyle} pins={pins} activeId={activeId} onPinClick={setActiveId} compact />
        <button style={{
          position: 'absolute', top: 12, right: 12,
          padding: '6px 12px', borderRadius: 999,
          background: 'white', border: '1px solid var(--line)',
          fontSize: 12, fontWeight: 500, color: 'var(--ink-2)',
          display: 'flex', alignItems: 'center', gap: 5,
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        }}>
          <Icon name="layers" size={12} />
          Full map
        </button>
      </div>

      {/* list */}
      <div style={{ flex: 1, overflow: 'auto', padding: '12px 12px 90px' }}>
        <div style={{ padding: '0 4px 8px', display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600, color: 'var(--ink)' }}>Nearby right now</h3>
          <span style={{ fontSize: 11, color: 'var(--ink-3)', fontFamily: 'Geist Mono, monospace' }}>{VENUES.length} spots</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {VENUES.slice(0, 4).map(v => (
            <VenueCard key={v.id} venue={v} density="compact" active={v.id === activeId} onClick={() => setActiveId(v.id)} />
          ))}
        </div>
      </div>

      {/* FAB */}
      <div style={{
        position: 'absolute', bottom: 44, left: '50%', transform: 'translateX(-50%)',
        display: 'flex', alignItems: 'center', gap: 8,
        padding: '12px 18px', borderRadius: 999,
        background: 'var(--ink)', color: 'white',
        fontSize: 14, fontWeight: 500,
        boxShadow: '0 10px 30px -8px rgba(20,30,60,0.4), 0 2px 6px rgba(0,0,0,0.15)',
      }}>
        <Icon name="sparkle" size={15} />
        Drop a Vibe
      </div>
    </div>
  );
}

function Footer() {
  return (
    <div style={{
      maxWidth: 1380, margin: '0 auto 40px', padding: '0 24px',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      fontFamily: 'Geist Mono, monospace', fontSize: 11, color: 'var(--ink-3)', letterSpacing: 1,
    }}>
      <span>HAVEN · VIEW 01 OF 03</span>
      <span>Awaiting feedback — Views 02 (Venue Detail) & 03 (Vibe Check) next.</span>
      <span>v0.1</span>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
