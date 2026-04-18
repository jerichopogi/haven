// Hand-drawn SVG icon set — lucide-style, 1.6 stroke, matches Geist UI
// Usage: <Icon name="wifi" size={16} />

const ICON_PATHS = {
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </>
  ),
  filter: (
    <path d="M3 5h18M7 12h10M10 19h4" />
  ),
  sliders: (
    <>
      <path d="M4 6h10M18 6h2" />
      <circle cx="16" cy="6" r="2" />
      <path d="M4 12h4M12 12h8" />
      <circle cx="10" cy="12" r="2" />
      <path d="M4 18h12M20 18h0" />
      <circle cx="18" cy="18" r="2" />
    </>
  ),
  bell: (
    <>
      <path d="M18 16H6l1.6-2.1A2 2 0 0 0 8 12.7V10a4 4 0 0 1 8 0v2.7c0 .43.14.85.4 1.2L18 16Z" />
      <path d="M10.5 19a1.5 1.5 0 0 0 3 0" />
    </>
  ),
  wifi: (
    <>
      <path d="M5 12.55a11 11 0 0 1 14 0" />
      <path d="M8.5 16.05a6 6 0 0 1 7 0" />
      <path d="M12 19.5h.01" />
      <path d="M2 8.82a15 15 0 0 1 20 0" />
    </>
  ),
  plug: (
    <>
      <path d="M9 2v6M15 2v6" />
      <path d="M7 8h10v4a5 5 0 0 1-10 0Z" />
      <path d="M12 17v5" />
    </>
  ),
  volume: (
    <>
      <path d="M4 9v6h3l5 4V5L7 9H4Z" />
      <path d="M16 8a5 5 0 0 1 0 8" />
    </>
  ),
  volumeOff: (
    <>
      <path d="M4 9v6h3l5 4V5L7 9H4Z" />
      <path d="m16 9 5 5M21 9l-5 5" />
    </>
  ),
  users: (
    <>
      <path d="M16 20v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 20v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  mapPin: (
    <>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  heart: (
    <path d="M20.8 5.6a5.5 5.5 0 0 0-7.8 0L12 6.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1 7.8 7.8 7.8-7.8 1-1.1a5.5 5.5 0 0 0 0-7.8Z" />
  ),
  heartFill: (
    <path d="M20.8 5.6a5.5 5.5 0 0 0-7.8 0L12 6.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1 7.8 7.8 7.8-7.8 1-1.1a5.5 5.5 0 0 0 0-7.8Z" fill="currentColor" />
  ),
  chevronDown: <path d="m6 9 6 6 6-6" />,
  chevronRight: <path d="m9 6 6 6-6 6" />,
  chevronLeft: <path d="m15 6-6 6 6 6" />,
  close: <path d="M18 6 6 18M6 6l12 12" />,
  check: <path d="m5 12 5 5 9-11" />,
  star: (
    <path d="M12 3.5 14.6 9l6.1.9-4.4 4.3 1 6.1-5.3-2.8-5.4 2.8 1-6.1L2.3 9.9 8.4 9l2.6-5.5Z" />
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3v2M12 19v2M5 12H3M21 12h-2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4" />
    </>
  ),
  coffee: (
    <>
      <path d="M4 8h13v6a5 5 0 0 1-10 0V8" />
      <path d="M17 10h2a2 2 0 0 1 0 4h-2" />
      <path d="M7 2v3M11 2v3" />
    </>
  ),
  arrowUp: <path d="M12 19V5m-7 7 7-7 7 7" />,
  directions: (
    <>
      <path d="m12 3 9 9-9 9-9-9 9-9Z" />
      <path d="M8 12h6v-2l3 3-3 3v-2H8" />
    </>
  ),
  share: (
    <>
      <circle cx="18" cy="5" r="2.5" />
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="19" r="2.5" />
      <path d="m8.2 10.8 7.6-4.3M8.2 13.2l7.6 4.3" />
    </>
  ),
  camera: (
    <>
      <path d="M4 7h3l2-2h6l2 2h3v12H4V7Z" />
      <circle cx="12" cy="13" r="3.5" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 13 9 5 9-5" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  target: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
    </>
  ),
  sparkle: (
    <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6 7.7 7.7M16.3 16.3l2.1 2.1M5.6 18.4 7.7 16.3M16.3 7.7l2.1-2.1" />
  ),
};

function Icon({ name, size = 16, color = 'currentColor', stroke = 1.7, fill, style, className }) {
  const body = ICON_PATHS[name];
  if (!body) return null;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill || 'none'}
      stroke={color}
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ flexShrink: 0, ...style }}
      className={className}
      aria-hidden="true"
    >
      {body}
    </svg>
  );
}

Object.assign(window, { Icon });
