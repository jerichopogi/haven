// Stylized map placeholder — no external tiles. Topographic lines, roads, blocks, water, pins.

function MapPlaceholder({ style = 'topo', pins = [], activeId, onPinClick, compact = false }) {
  const W = 1200, H = 900;

  const bg = {
    topo: 'linear-gradient(180deg, oklch(0.97 0.008 80) 0%, oklch(0.95 0.012 90) 100%)',
    grid: 'oklch(0.965 0.008 90)',
    solid: 'oklch(0.94 0.01 245)',
    sat: 'linear-gradient(135deg, oklch(0.88 0.03 210), oklch(0.82 0.04 160))',
  }[style] || 'oklch(0.96 0.008 85)';

  return (
    <div style={{
      position: 'absolute', inset: 0, background: bg, overflow: 'hidden',
    }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" preserveAspectRatio="xMidYMid slice"
        style={{ position: 'absolute', inset: 0, display: 'block' }}>
        <defs>
          <pattern id="dots" x="0" y="0" width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.9" fill="oklch(0.78 0.01 245)" opacity="0.35" />
          </pattern>
          <linearGradient id="water" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="oklch(0.88 0.035 230)" />
            <stop offset="1" stopColor="oklch(0.82 0.05 230)" />
          </linearGradient>
          <linearGradient id="park" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="oklch(0.93 0.05 140)" />
            <stop offset="1" stopColor="oklch(0.89 0.07 145)" />
          </linearGradient>
          <filter id="soft"><feGaussianBlur stdDeviation="0.4" /></filter>
        </defs>

        {/* dotted base */}
        <rect width={W} height={H} fill="url(#dots)" opacity="0.7" />

        {/* WATER — bay in the right portion */}
        <path d="M 900,0 L 1200,0 L 1200,900 L 820,900 C 840,700 980,560 900,380 C 860,260 920,120 900,0 Z"
          fill="url(#water)" opacity="0.75" />
        {/* small ripples */}
        {[0.6, 0.7, 0.8].map((p, i) => (
          <path key={i} d={`M ${880 + i*40} ${200 + i*80} q 40 -20 80 0 t 80 0`}
            stroke="oklch(0.96 0.02 230)" fill="none" strokeWidth="1.2" opacity="0.6" />
        ))}

        {/* PARK — green rounded block */}
        <path d="M 200,540 Q 190,480 260,470 L 420,460 Q 470,470 470,520 L 475,640 Q 470,680 420,680 L 240,685 Q 200,680 200,640 Z"
          fill="url(#park)" opacity="0.75" />

        {/* Topographic contour lines */}
        {style === 'topo' && (
          <g stroke="oklch(0.78 0.018 85)" fill="none" opacity="0.35">
            {[0, 1, 2, 3, 4, 5, 6, 7].map(i => (
              <path key={i}
                d={`M ${-80 + i*20} ${180 + i*60} C ${200 + i*30} ${120 + i*70}, ${480 + i*20} ${240 + i*50}, ${820 + i*10} ${160 + i*70}`}
                strokeWidth={0.8} />
            ))}
            {[0, 1, 2, 3, 4].map(i => (
              <path key={`b${i}`}
                d={`M ${-40 + i*30} ${720 - i*50} C ${260 + i*20} ${780 - i*40}, ${540 + i*10} ${660 - i*30}, ${880 + i*5} ${740 - i*40}`}
                strokeWidth={0.8} />
            ))}
          </g>
        )}

        {/* Street grid — thicker arterials, thin cross streets */}
        <g stroke="oklch(0.88 0.01 245)" strokeLinecap="round">
          {/* horizontals */}
          {[120, 240, 360, 480, 600, 720, 840].map(y => (
            <line key={`h${y}`} x1="0" y1={y} x2="880" y2={y} strokeWidth={y % 240 === 0 ? 3.5 : 1.6} opacity={y % 240 === 0 ? 0.9 : 0.6} />
          ))}
          {/* verticals */}
          {[80, 200, 320, 440, 560, 680, 800].map(x => (
            <line key={`v${x}`} x1={x} y1="0" x2={x} y2="900" strokeWidth={x % 240 === 80 ? 3.5 : 1.4} opacity={x % 240 === 80 ? 0.9 : 0.55} />
          ))}
          {/* diagonal boulevard */}
          <line x1="0" y1="820" x2="880" y2="200" strokeWidth={4} opacity={0.85} stroke="oklch(0.9 0.01 245)" />
        </g>

        {/* road casings (inner whites) */}
        <g stroke="oklch(0.99 0 0)" strokeLinecap="round">
          {[120, 360, 600, 840].map(y => (
            <line key={`hw${y}`} x1="0" y1={y} x2="880" y2={y} strokeWidth={1.2} />
          ))}
          {[80, 320, 560, 800].map(x => (
            <line key={`vw${x}`} x1={x} y1="0" x2={x} y2="900" strokeWidth={1.2} />
          ))}
          <line x1="0" y1="820" x2="880" y2="200" strokeWidth={1.4} />
        </g>

        {/* Building blocks — subtle shaded rectangles */}
        <g fill="oklch(0.92 0.006 80)" opacity="0.55">
          <rect x="120" y="140" width="60" height="80" rx="3" />
          <rect x="220" y="140" width="80" height="60" rx="3" />
          <rect x="360" y="260" width="70" height="70" rx="3" />
          <rect x="520" y="140" width="50" height="80" rx="3" />
          <rect x="600" y="260" width="70" height="50" rx="3" />
          <rect x="120" y="380" width="60" height="60" rx="3" />
          <rect x="600" y="480" width="60" height="80" rx="3" />
          <rect x="720" y="380" width="80" height="60" rx="3" />
          <rect x="120" y="740" width="90" height="60" rx="3" />
          <rect x="340" y="740" width="60" height="80" rx="3" />
          <rect x="560" y="740" width="70" height="60" rx="3" />
        </g>

        {/* Label — neighborhood whisper */}
        <text x="350" y="600" fontFamily="Instrument Serif, serif" fontSize="32" fill="oklch(0.55 0.04 140)" opacity="0.65" fontStyle="italic">
          Hayes Park
        </text>
        <text x="100" y="100" fontFamily="Geist Mono, monospace" fontSize="11" fill="oklch(0.55 0.008 245)" opacity="0.6" letterSpacing="2">
          MISSION · SOMA
        </text>
        <text x="940" y="780" fontFamily="Instrument Serif, serif" fontSize="36" fill="oklch(0.45 0.05 230)" opacity="0.55" fontStyle="italic">
          the Bay
        </text>
      </svg>

      {/* Pins — positioned in %*/}
      {pins.map(p => (
        <MapPin key={p.id} {...p} active={p.id === activeId} onClick={() => onPinClick && onPinClick(p.id)} compact={compact} />
      ))}

      {/* You-are-here */}
      <div style={{
        position: 'absolute', left: '46%', top: '62%', transform: 'translate(-50%, -50%)',
      }}>
        <div style={{
          width: 18, height: 18, borderRadius: 999, background: 'var(--primary)',
          border: '3px solid white', boxShadow: '0 0 0 3px color-mix(in oklab, var(--primary) 25%, transparent), 0 2px 6px rgba(0,0,0,0.2)',
        }} />
      </div>

      {/* Map controls — top right */}
      {!compact && (
        <div style={{ position: 'absolute', top: 16, right: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <MapChip><Icon name="layers" size={15} /></MapChip>
          <div style={{
            background: 'white', borderRadius: 12, boxShadow: '0 1px 2px rgba(0,0,0,0.06), 0 4px 12px rgba(0,0,0,0.06)',
            border: '1px solid var(--line)', overflow: 'hidden', display: 'flex', flexDirection: 'column',
          }}>
            <button style={{ padding: 10, borderBottom: '1px solid var(--line-2)' }}><Icon name="plus" size={15} /></button>
            <button style={{ padding: 10 }}><Icon name="minus" size={15} /></button>
          </div>
          <MapChip><Icon name="target" size={15} /></MapChip>
        </div>
      )}

      {/* Scale + attribution */}
      {!compact && (
        <div style={{
          position: 'absolute', bottom: 14, left: 16,
          fontFamily: 'Geist Mono, monospace', fontSize: 10, letterSpacing: 1,
          color: 'oklch(0.45 0.01 245)', display: 'flex', alignItems: 'center', gap: 8,
        }}>
          <div style={{ width: 60, height: 3, background: 'oklch(0.3 0.01 245)', borderLeft: '2px solid oklch(0.3 0.01 245)', borderRight: '2px solid oklch(0.3 0.01 245)' }} />
          <span>500 FT</span>
        </div>
      )}
    </div>
  );
}

function MapChip({ children }) {
  return (
    <button style={{
      width: 36, height: 36, borderRadius: 12, background: 'white',
      border: '1px solid var(--line)', display: 'flex', alignItems: 'center', justifyContent: 'center',
      boxShadow: '0 1px 2px rgba(0,0,0,0.06), 0 4px 12px rgba(0,0,0,0.06)',
    }}>{children}</button>
  );
}

function MapPin({ id, lat, lng, venue, active, onClick, compact }) {
  const left = `${lng * 100}%`;
  const top = `${lat * 100}%`;
  const tone = venue.noise === 'Silent' || venue.noise === 'Low' ? 'good'
             : venue.noise === 'Ambient' ? 'mid' : 'bad';
  const colors = TONE_STYLE[tone];

  return (
    <button onClick={onClick} style={{
      position: 'absolute', left, top, transform: 'translate(-50%, -100%)',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      zIndex: active ? 20 : 10,
    }}>
      {active && !compact ? (
        <div style={{
          background: 'white', borderRadius: 14, padding: '8px 12px',
          boxShadow: '0 4px 16px rgba(20,30,60,0.18), 0 1px 2px rgba(0,0,0,0.08)',
          border: '1px solid var(--line)', marginBottom: 6,
          display: 'flex', alignItems: 'center', gap: 8, whiteSpace: 'nowrap',
          fontSize: 13, fontWeight: 500, color: 'var(--ink)',
        }}>
          <div style={{ width: 8, height: 8, borderRadius: 999, background: colors.dot }} />
          {venue.name}
          <span style={{ fontFamily: 'Geist Mono, monospace', fontSize: 11, color: 'var(--ink-3)', fontWeight: 400 }}>
            {venue.distance}
          </span>
        </div>
      ) : null}
      <div style={{
        width: active ? 34 : 28, height: active ? 34 : 28, borderRadius: 999,
        background: active ? 'var(--primary)' : 'white',
        border: active ? '3px solid white' : `2px solid var(--primary-ink)`,
        boxShadow: active
          ? '0 0 0 4px color-mix(in oklab, var(--primary) 20%, transparent), 0 4px 12px rgba(0,0,0,0.2)'
          : '0 1px 3px rgba(0,0,0,0.15), 0 2px 8px rgba(0,0,0,0.08)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'all .15s ease',
      }}>
        <div style={{
          width: 8, height: 8, borderRadius: 999, background: active ? 'white' : colors.dot,
        }} />
      </div>
    </button>
  );
}

Object.assign(window, { MapPlaceholder });
