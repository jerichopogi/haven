// Venue dataset — realistic copy, stock imagery URLs, computed vibe metrics.

const VENUES = [
  {
    id: 'v1',
    name: 'Grounds & Keep',
    type: 'Specialty Coffee',
    neighborhood: 'Mission',
    distance: '0.3 mi',
    walkMin: 6,
    rating: 4.7,
    reviews: 284,
    price: '$$',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=900&auto=format&fit=crop&q=70',
    images: [
      'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1600&auto=format&fit=crop&q=75',
      'https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=1600&auto=format&fit=crop&q=75',
      'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1600&auto=format&fit=crop&q=75',
      'https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=1600&auto=format&fit=crop&q=75',
    ],
    hours: 'Open · closes 8 PM',
    wifiMbps: 186,
    noise: 'Low',    // Silent | Low | Ambient | Loud
    outlets: 'Plenty',// Plenty | Few | None
    seating: 'Half-full', // Empty | Half-full | Packed
    busyPct: 54,
    noisePct: 32,
    tags: ['Quiet', 'Fast Wi-Fi', 'Outlets', 'Open Now'],
    lastReport: '4 min ago',
    reporters: 12,
    blurb: 'Converted mechanic’s shop with skylights, oat-milk flat whites, and a back bench row engineered for laptops.',
    lat: 0.38, lng: 0.42,
  },
  {
    id: 'v2',
    name: 'Atrium Library',
    type: 'Public Library',
    neighborhood: 'Hayes Valley',
    distance: '0.6 mi',
    walkMin: 11,
    rating: 4.9,
    reviews: 512,
    price: 'Free',
    image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=900&auto=format&fit=crop&q=70',
    images: [
      'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1600&auto=format&fit=crop&q=75',
      'https://images.unsplash.com/photo-1568667256549-094345857637?w=1600&auto=format&fit=crop&q=75',
    ],
    hours: 'Open · closes 9 PM',
    wifiMbps: 312,
    noise: 'Silent',
    outlets: 'Plenty',
    seating: 'Half-full',
    busyPct: 48,
    noisePct: 12,
    tags: ['Silent', 'Fast Wi-Fi', 'Outlets', 'Free'],
    lastReport: '12 min ago',
    reporters: 8,
    blurb: 'Four-story reading room with carrels along the north wall — classic deep-focus territory.',
    lat: 0.52, lng: 0.28,
  },
  {
    id: 'v3',
    name: 'North Pier Roastery',
    type: 'Cafe + Bakery',
    neighborhood: 'Embarcadero',
    distance: '0.8 mi',
    walkMin: 14,
    rating: 4.4,
    reviews: 731,
    price: '$$',
    image: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=900&auto=format&fit=crop&q=70',
    images: [
      'https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1600&auto=format&fit=crop&q=75',
    ],
    hours: 'Open · closes 6 PM',
    wifiMbps: 74,
    noise: 'Ambient',
    outlets: 'Few',
    seating: 'Packed',
    busyPct: 88,
    noisePct: 62,
    tags: ['Open Now'],
    lastReport: '2 min ago',
    reporters: 21,
    blurb: 'Loud, lively, view of the bay. Good for calls when the back patio opens at 10.',
    lat: 0.72, lng: 0.55,
  },
  {
    id: 'v4',
    name: 'Workbench Coworking',
    type: 'Coworking · Day pass',
    neighborhood: 'SoMa',
    distance: '0.9 mi',
    walkMin: 16,
    rating: 4.8,
    reviews: 196,
    price: '$29/day',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&auto=format&fit=crop&q=70',
    images: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&auto=format&fit=crop&q=75',
    ],
    hours: 'Open · closes 10 PM',
    wifiMbps: 940,
    noise: 'Low',
    outlets: 'Plenty',
    seating: 'Half-full',
    busyPct: 41,
    noisePct: 28,
    tags: ['Quiet', 'Fast Wi-Fi', 'Outlets', 'Open Now'],
    lastReport: '1 min ago',
    reporters: 4,
    blurb: 'Phone booths, standing desks, unlimited pourover. Fibre backbone, no throttling.',
    lat: 0.61, lng: 0.72,
  },
  {
    id: 'v5',
    name: 'Fern & Folio',
    type: 'Tea House',
    neighborhood: 'Cole Valley',
    distance: '1.2 mi',
    walkMin: 23,
    rating: 4.6,
    reviews: 142,
    price: '$$',
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=900&auto=format&fit=crop&q=70',
    images: [
      'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=1600&auto=format&fit=crop&q=75',
    ],
    hours: 'Open · closes 7 PM',
    wifiMbps: 128,
    noise: 'Low',
    outlets: 'Few',
    seating: 'Half-full',
    busyPct: 55,
    noisePct: 24,
    tags: ['Quiet', 'Open Now'],
    lastReport: '18 min ago',
    reporters: 3,
    blurb: 'Plant-wall corner with deep two-tops. Tea refills included, 2-hour soft limit at lunch.',
    lat: 0.22, lng: 0.64,
  },
  {
    id: 'v6',
    name: 'Stacks Hotel Lobby',
    type: 'Hotel Lobby',
    neighborhood: 'Downtown',
    distance: '1.4 mi',
    walkMin: 26,
    rating: 4.3,
    reviews: 88,
    price: 'Free',
    image: 'https://images.unsplash.com/photo-1564540583246-934409427776?w=900&auto=format&fit=crop&q=70',
    images: [
      'https://images.unsplash.com/photo-1564540583246-934409427776?w=1600&auto=format&fit=crop&q=75',
    ],
    hours: 'Open 24 hrs',
    wifiMbps: 220,
    noise: 'Ambient',
    outlets: 'Plenty',
    seating: 'Empty',
    busyPct: 18,
    noisePct: 44,
    tags: ['Fast Wi-Fi', 'Outlets', 'Open Now', '24h'],
    lastReport: '33 min ago',
    reporters: 2,
    blurb: 'Marble lobby with leather armchairs. Nobody minds if you stay all day.',
    lat: 0.83, lng: 0.34,
  },
];

const FILTERS = [
  { id: 'open', label: 'Open Now', icon: 'clock' },
  { id: 'quiet', label: 'Quiet', icon: 'volumeOff' },
  { id: 'wifi', label: 'Fast Wi-Fi', icon: 'wifi' },
  { id: 'outlets', label: 'Outlets', icon: 'plug' },
  { id: 'seats', label: 'Open Seats', icon: 'users' },
  { id: 'free', label: 'Free', icon: 'coffee' },
  { id: 'cowork', label: 'Coworking', icon: 'layers' },
  { id: 'late', label: 'Late Hours', icon: 'sun' },
];

// Vibe helpers
function vibeColor(kind, value) {
  // returns {bg, fg, label}
  if (kind === 'noise') {
    if (value === 'Silent' || value === 'Low') return { tone: 'good', label: value };
    if (value === 'Ambient') return { tone: 'mid', label: value };
    return { tone: 'bad', label: value };
  }
  if (kind === 'outlets') {
    if (value === 'Plenty') return { tone: 'good', label: 'Plenty' };
    if (value === 'Few') return { tone: 'mid', label: 'A few' };
    return { tone: 'bad', label: 'None' };
  }
  if (kind === 'seating') {
    if (value === 'Empty') return { tone: 'good', label: 'Empty' };
    if (value === 'Half-full') return { tone: 'mid', label: 'Half-full' };
    return { tone: 'bad', label: 'Packed' };
  }
  if (kind === 'wifi') {
    if (value >= 150) return { tone: 'good', label: `${value} Mbps` };
    if (value >= 60) return { tone: 'mid', label: `${value} Mbps` };
    return { tone: 'bad', label: `${value} Mbps` };
  }
  return { tone: 'mid', label: String(value) };
}

const TONE_STYLE = {
  good: { bg: 'var(--good-soft)', fg: 'var(--good)', dot: 'var(--good)' },
  mid:  { bg: 'var(--mid-soft)',  fg: 'oklch(0.48 0.12 70)', dot: 'var(--mid)' },
  bad:  { bg: 'var(--bad-soft)',  fg: 'var(--bad)', dot: 'var(--bad)' },
};

Object.assign(window, { VENUES, FILTERS, vibeColor, TONE_STYLE });
