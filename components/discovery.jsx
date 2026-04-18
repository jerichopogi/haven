// View 1 — Discovery Dashboard

function TopNav({ onSearch, search }) {
  return (
    <header style={{
      height: 64, display: 'flex', alignItems: 'center', gap: 16,
      padding: '0 24px',
      background: 'var(--surface)',
      borderBottom: '1px solid var(--line)',
      position: 'sticky', top: 0, zIndex: 30,
    }}>
      {/* Wordmark */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginRight: 12 }}>
        <HavenMark />
        <span className="serif" style={{ fontSize: 26, lineHeight: 1, color: 'var(--primary-ink)', marginTop: 2 }}>
          Haven
        </span>
      </div>

      {/* Location context */}
      <button style={{
        display: 'flex', alignItems: 'center', gap: 8,
        padding: '8px 12px', borderRadius: 999,
        border: '1px solid var(--line)', background: 'var(--paper)',
        fontSize: 13, color: 'var(--ink-2)', fontWeight: 500,
      }}>
        <Icon name="mapPin" size={14} color="var(--primary)" />
        Mission, SF
        <Icon name="chevronDown" size={14} color="var(--ink-3)" />
      </button>

      {/* Search */}
      <div style={{ flex: 1, maxWidth: 520, margin: '0 auto', position: 'relative' }}>
        <Icon name="search" size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }} color="var(--ink-3)" />
        <input
          value={search}
          onChange={e => onSearch(e.target.value)}
          placeholder="Search cafes, libraries, coworking…"
          style={{
            width: '100%', height: 40, borderRadius: 999,
            border: '1px solid var(--line)', background: 'var(--paper)',
            padding: '0 16px 0 40px', fontSize: 14, color: 'var(--ink)',
          }}
        />
        <div style={{
          position: 'absolute', right: 6, top: 5,
          display: 'flex', alignItems: 'center', gap: 6,
          padding: '4px 10px', borderRadius: 999, background: 'white',
          border: '1px solid var(--line)',
          fontFamily: 'Geist Mono, monospace', fontSize: 11, color: 'var(--ink-3)',
        }}>⌘K</div>
      </div>

      {/* Right cluster */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <IconBtn name="sparkle" label="My spots" />
        <IconBtn name="bell" label="Alerts" badge />
        <div style={{ width: 1, height: 24, background: 'var(--line)', margin: '0 8px' }} />
        <button style={{
          display: 'flex', alignItems: 'center', gap: 8, padding: '6px 8px 6px 12px',
          borderRadius: 999, border: '1px solid var(--line)', background: 'var(--paper)',
        }}>
          <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--ink-2)' }}>240 pts</span>
          <div style={{
            width: 28, height: 28, borderRadius: 999, overflow: 'hidden',
            border: '2px solid white', boxShadow: '0 0 0 1px var(--line)',
            background: 'linear-gradient(135deg, oklch(0.75 0.09 35), oklch(0.65 0.12 20))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'white', fontSize: 11, fontWeight: 600, fontFamily: 'Geist, sans-serif',
          }}>MV</div>
        </button>
      </div>
    </header>
  );
}

function IconBtn({ name, label, badge }) {
  return (
    <button title={label} style={{
      width: 36, height: 36, borderRadius: 10,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: 'var(--ink-2)', position: 'relative',
    }}>
      <Icon name={name} size={18} />
      {badge && <div style={{
        position: 'absolute', top: 8, right: 8, width: 7, height: 7, borderRadius: 999,
        background: 'var(--bad)', border: '1.5px solid white',
      }} />}
    </button>
  );
}

function HavenMark() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <path d="M5 22 L5 12 L14 5 L23 12 L23 22 Z"
        stroke="var(--primary)" strokeWidth="1.8" strokeLinejoin="round" fill="var(--primary-soft)" />
      <circle cx="14" cy="16" r="2.6" fill="var(--primary)" />
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────

function FilterBar({ active, onToggle, density, onDensity }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 8,
      padding: '12px 24px',
      background: 'var(--surface)', borderBottom: '1px solid var(--line)',
      position: 'sticky', top: 64, zIndex: 20,
    }}>
      <button style={{
        display: 'flex', alignItems: 'center', gap: 8,
        padding: '8px 14px', borderRadius: 999,
        background: 'var(--ink)', color: 'white',
        fontSize: 13, fontWeight: 500, whiteSpace: 'nowrap', flexShrink: 0,
      }}>
        <Icon name="sliders" size={14} />
        All filters
        <span style={{
          fontFamily: 'Geist Mono, monospace', fontSize: 10, opacity: 0.8,
          padding: '1px 6px', borderRadius: 999, background: 'rgba(255,255,255,0.18)',
        }}>3</span>
      </button>

      <div style={{ width: 1, height: 24, background: 'var(--line)', margin: '0 4px' }} />

      <div style={{
        display: 'flex', gap: 8, overflow: 'auto', flex: 1,
        scrollbarWidth: 'none',
      }} className="hide-scrollbar">
        {FILTERS.map(f => {
          const on = active.includes(f.id);
          return (
            <button key={f.id} onClick={() => onToggle(f.id)} style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '8px 14px', borderRadius: 999,
              border: `1px solid ${on ? 'var(--primary-ink)' : 'var(--line)'}`,
              background: on ? 'var(--primary-ink)' : 'white',
              color: on ? 'white' : 'var(--ink-2)',
              fontSize: 13, fontWeight: 500, whiteSpace: 'nowrap',
              transition: 'all .12s',
            }}>
              <Icon name={f.icon} size={14} />
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Sort + density */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <button style={{
          display: 'flex', alignItems: 'center', gap: 6,
          padding: '8px 12px', borderRadius: 999, border: '1px solid var(--line)', background: 'white',
          fontSize: 13, fontWeight: 500, color: 'var(--ink-2)',
          whiteSpace: 'nowrap', flexShrink: 0,
        }}>
          Sort: Best match
          <Icon name="chevronDown" size={14} color="var(--ink-3)" />
        </button>
      </div>
      <style>{`.hide-scrollbar::-webkit-scrollbar{display:none}`}</style>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────

function VibeBadge({ kind, value, size = 'sm' }) {
  const v = vibeColor(kind, value);
  const s = TONE_STYLE[v.tone];
  const iconName = kind === 'noise' ? (value === 'Silent' ? 'volumeOff' : 'volume')
                 : kind === 'wifi' ? 'wifi'
                 : kind === 'outlets' ? 'plug'
                 : kind === 'seating' ? 'users' : 'sparkle';
  const pad = size === 'sm' ? '4px 8px' : '6px 10px';
  const fs = size === 'sm' ? 11 : 12;
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      padding: pad, borderRadius: 7,
      background: s.bg, color: s.fg,
      fontSize: fs, fontWeight: 500, lineHeight: 1,
    }}>
      <Icon name={iconName} size={size === 'sm' ? 11 : 13} stroke={1.9} />
      {v.label}
    </div>
  );
}

function VenueCard({ venue, active, onClick, density }) {
  const compact = density === 'compact';
  const rich = density === 'rich';
  const imgH = compact ? 120 : rich ? 200 : 160;

  return (
    <article onClick={onClick} style={{
      display: 'grid',
      gridTemplateColumns: compact ? '112px 1fr' : '1fr',
      gap: compact ? 12 : 0,
      padding: compact ? 10 : 0,
      background: active ? 'color-mix(in oklab, var(--primary) 4%, white)' : 'white',
      border: `1px solid ${active ? 'var(--primary)' : 'var(--line)'}`,
      borderRadius: 16,
      overflow: 'hidden',
      cursor: 'pointer',
      transition: 'all .15s ease',
      flexShrink: 0,
      boxShadow: active ? '0 6px 20px -8px color-mix(in oklab, var(--primary) 30%, transparent)' : '0 1px 2px rgba(20,30,60,0.04)',
    }}
    onMouseEnter={e => { if (!active) e.currentTarget.style.borderColor = 'var(--ink-3)'; }}
    onMouseLeave={e => { if (!active) e.currentTarget.style.borderColor = 'var(--line)'; }}
    >
      {/* Image */}
      <div style={{
        position: 'relative',
        height: compact ? 92 : imgH,
        borderRadius: compact ? 10 : 0,
        overflow: 'hidden',
        background: 'oklch(0.92 0.01 240)',
      }}>
        <img src={venue.image} alt="" style={{
          width: '100%', height: '100%', objectFit: 'cover', display: 'block',
        }} loading="lazy" />
        {/* top-left live pulse */}
        <div style={{
          position: 'absolute', top: 10, left: 10,
          display: 'flex', alignItems: 'center', gap: 6,
          padding: '4px 8px', borderRadius: 999,
          background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(4px)',
          fontSize: 11, fontWeight: 500, color: 'var(--ink)',
        }}>
          <LivePulse />
          {venue.lastReport}
        </div>
        {/* heart */}
        {!compact && (
          <button onClick={e => e.stopPropagation()} style={{
            position: 'absolute', top: 10, right: 10,
            width: 30, height: 30, borderRadius: 999,
            background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(4px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--ink-2)',
          }}>
            <Icon name="heart" size={15} />
          </button>
        )}
        {/* price tag */}
        {!compact && (
          <div style={{
            position: 'absolute', bottom: 10, left: 10,
            padding: '3px 8px', borderRadius: 6,
            background: 'rgba(20,30,60,0.82)', color: 'white',
            fontSize: 11, fontWeight: 500, fontFamily: 'Geist Mono, monospace',
          }}>{venue.price}</div>
        )}
      </div>

      {/* Body */}
      <div style={{ padding: compact ? '4px 4px' : rich ? '16px 16px 14px' : '12px 14px 14px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 10 }}>
          <h3 style={{
            margin: 0, fontSize: compact ? 14 : 16, fontWeight: 600,
            color: 'var(--ink)', letterSpacing: '-0.01em',
            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          }}>
            {venue.name}
          </h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: 3, color: 'var(--ink-2)', fontSize: 12, fontWeight: 500 }}>
            <Icon name="star" size={12} fill="oklch(0.75 0.13 75)" color="oklch(0.75 0.13 75)" />
            {venue.rating}
          </div>
        </div>

        <div style={{
          marginTop: 3, fontSize: 12, color: 'var(--ink-3)',
          display: 'flex', alignItems: 'center', gap: 6,
        }}>
          <span>{venue.type}</span>
          <span style={{ opacity: 0.4 }}>·</span>
          <span>{venue.distance}</span>
          <span style={{ opacity: 0.4 }}>·</span>
          <span style={{
            color: venue.hours.startsWith('Open') ? 'var(--good)' : 'var(--bad)',
            fontWeight: 500,
          }}>{venue.hours.replace('Open · ', '').replace('Open ', '')}</span>
        </div>

        {rich && (
          <p style={{
            margin: '8px 0 0', fontSize: 13, color: 'var(--ink-2)',
            lineHeight: 1.45, textWrap: 'pretty',
            display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
          }}>{venue.blurb}</p>
        )}

        {/* Vibe badges */}
        <div style={{ marginTop: compact ? 6 : 10, display: 'flex', flexWrap: 'wrap', gap: 5 }}>
          <VibeBadge kind="noise" value={venue.noise} />
          <VibeBadge kind="wifi" value={venue.wifiMbps} />
          <VibeBadge kind="outlets" value={venue.outlets} />
          {rich && <VibeBadge kind="seating" value={venue.seating} />}
        </div>
      </div>
    </article>
  );
}

function LivePulse() {
  return (
    <div style={{ position: 'relative', width: 8, height: 8 }}>
      <div style={{
        position: 'absolute', inset: 0, borderRadius: 999, background: 'var(--good)',
      }} />
      <div style={{
        position: 'absolute', inset: -3, borderRadius: 999,
        border: '2px solid var(--good)', opacity: 0.5,
        animation: 'pulse 1.8s ease-out infinite',
      }} />
      <style>{`@keyframes pulse { 0%{transform:scale(.6);opacity:.6} 100%{transform:scale(1.8);opacity:0} }`}</style>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────

function Discovery({ activeId, setActiveId, density, onOpenVenue, onOpenCheckin }) {
  const [search, setSearch] = React.useState('');
  const [filters, setFilters] = React.useState(['wifi', 'outlets', 'quiet']);
  const toggle = id => setFilters(fs => fs.includes(id) ? fs.filter(x => x !== id) : [...fs, id]);

  const mapStyle = window.__TWEAKS.map || 'topo';
  const pins = VENUES.map(v => ({ id: v.id, lat: v.lat, lng: v.lng, venue: v }));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: 'var(--paper)' }}>
      <TopNav search={search} onSearch={setSearch} />
      <FilterBar active={filters} onToggle={toggle} />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 480px', flex: 1, overflow: 'hidden' }}>
        {/* MAP */}
        <div style={{ position: 'relative', borderRight: '1px solid var(--line)' }}>
          <MapPlaceholder style={mapStyle} pins={pins} activeId={activeId} onPinClick={setActiveId} />

          {/* Floating results header over map */}
          <div style={{
            position: 'absolute', top: 16, left: 16,
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '8px 14px', borderRadius: 999,
            background: 'white', border: '1px solid var(--line)',
            boxShadow: '0 1px 2px rgba(0,0,0,0.04), 0 8px 24px -12px rgba(0,0,0,0.12)',
            fontSize: 13, color: 'var(--ink-2)', fontWeight: 500, whiteSpace: 'nowrap',
          }}>
            <Icon name="sparkle" size={14} color="var(--primary)" />
            <span><span style={{ color: 'var(--ink)' }}>{VENUES.length} places</span> match · live data</span>
          </div>

          {/* Redo search button */}
          <button style={{
            position: 'absolute', bottom: 20, left: '50%', transform: 'translateX(-50%)',
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '10px 16px', borderRadius: 999,
            background: 'var(--ink)', color: 'white',
            fontSize: 13, fontWeight: 500,
            boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
          }}>
            <Icon name="search" size={14} />
            Search this area
          </button>
        </div>

        {/* LIST */}
        <div style={{ display: 'flex', flexDirection: 'column', background: 'var(--paper)', overflow: 'hidden' }}>
          <div style={{
            padding: '18px 20px 10px',
            display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
          }}>
            <div>
              <h2 className="serif" style={{ margin: 0, fontSize: 28, lineHeight: 1.1, color: 'var(--ink)' }}>
                Places to work nearby
              </h2>
              <p style={{ margin: '4px 0 0', fontSize: 12, color: 'var(--ink-3)' }}>
                Showing {VENUES.length} spots · updated {new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
              </p>
            </div>
            <button style={{
              fontSize: 12, color: 'var(--primary)', fontWeight: 500,
              display: 'flex', alignItems: 'center', gap: 4,
            }}>
              <Icon name="mapPin" size={13} />
              List view
            </button>
          </div>

          <div style={{ overflow: 'auto', padding: '0 20px 20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            {VENUES.map(v => (
              <VenueCard
                key={v.id}
                venue={v}
                density={density}
                active={v.id === activeId}
                onClick={() => { setActiveId(v.id); onOpenVenue && onOpenVenue(v.id); }}
              />
            ))}

            {/* subtle prompt */}
            <button onClick={onOpenCheckin} style={{
              marginTop: 4, padding: '14px 16px', borderRadius: 14,
              border: '1px dashed var(--line)', background: 'transparent',
              display: 'flex', alignItems: 'center', gap: 10,
              color: 'var(--ink-2)', fontSize: 13, textAlign: 'left',
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: 10,
                background: 'var(--primary-soft)', color: 'var(--primary)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}><Icon name="sparkle" size={15} /></div>
              <div>
                <div style={{ fontWeight: 500, color: 'var(--ink)' }}>Working somewhere right now?</div>
                <div style={{ color: 'var(--ink-3)', fontSize: 12 }}>Drop a Vibe Check · earn 15 pts</div>
              </div>
              <Icon name="chevronRight" size={16} style={{ marginLeft: 'auto' }} color="var(--ink-3)" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { Discovery, VenueCard, VibeBadge, TopNav, FilterBar });
