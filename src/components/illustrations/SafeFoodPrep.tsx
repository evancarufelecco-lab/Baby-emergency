function GrapePanel() {
  return (
    <svg viewBox="0 0 280 150" aria-hidden="true">
      <circle cx="70" cy="62" r="32" fill="#7A4E8A" />
      <path d="M70 30c0-12 10-18 16-20" stroke="#3D6B62" strokeWidth="4" fill="none" />
      <path d="M50 46l40 32M90 46L50 78" stroke="#9A322C" strokeWidth="5" />
      <g transform="translate(150 28)">
        <path d="M32 8c18 0 32 16 32 34 0 20-14 36-32 36S0 62 0 42C0 24 14 8 32 8z" fill="#8B5E9A" />
        <path d="M32 8v70M0 43h64" stroke="#F7F3EB" strokeWidth="4" />
      </g>
    </svg>
  )
}

function HotDogPanel() {
  return (
    <svg viewBox="0 0 280 150" aria-hidden="true">
      <rect x="28" y="48" width="108" height="42" rx="21" fill="#C46A4A" />
      <path d="M44 58h76" stroke="#9A322C" strokeWidth="4" />
      <rect x="168" y="40" width="36" height="22" rx="7" fill="#C46A4A" />
      <rect x="212" y="40" width="36" height="22" rx="7" fill="#C46A4A" />
      <rect x="168" y="72" width="36" height="22" rx="7" fill="#C46A4A" />
      <rect x="212" y="72" width="36" height="22" rx="7" fill="#C46A4A" />
    </svg>
  )
}

function MashPanel() {
  return (
    <svg viewBox="0 0 280 150" aria-hidden="true">
      <circle cx="58" cy="70" r="26" fill="#E09A3E" />
      <circle cx="104" cy="80" r="18" fill="#D9842A" />
      <path d="M140 72h36" stroke="#2F6B5C" strokeWidth="4" />
      <path d="M168 62l14 10-14 10" fill="#2F6B5C" />
      <ellipse cx="222" cy="74" rx="40" ry="22" fill="#E8B86A" />
      <ellipse cx="210" cy="68" rx="10" ry="6" fill="#F0C98A" />
      <ellipse cx="234" cy="80" rx="12" ry="7" fill="#F0C98A" />
    </svg>
  )
}

function RollPanel() {
  return (
    <svg viewBox="0 0 280 150" aria-hidden="true">
      <ellipse cx="78" cy="74" rx="36" ry="44" fill="#EFE7DA" stroke="#CDBDA6" strokeWidth="4" />
      <ellipse cx="78" cy="74" rx="18" ry="24" fill="#F7F3EB" stroke="#CDBDA6" strokeWidth="4" />
      <circle cx="168" cy="58" r="14" fill="#C4453C" />
      <rect x="198" y="44" width="26" height="26" rx="5" fill="#3D6B62" />
      <circle cx="186" cy="104" r="18" fill="#7A4E8A" />
    </svg>
  )
}

const panels = [
  {
    title: 'Grapes & cherry tomatoes',
    left: 'Whole = hazard',
    right: 'Quarter lengthwise',
    visual: <GrapePanel />,
  },
  {
    title: 'Hot dogs & sausages',
    left: 'No coin slices',
    right: 'Lengthwise, then pieces',
    visual: <HotDogPanel />,
  },
  {
    title: 'Hard foods: soften or mash',
    left: 'Raw / hard',
    right: 'Cooked & mashed',
    visual: <MashPanel />,
  },
  {
    title: 'Toilet-paper-roll toy check',
    left: 'If it fits through the roll, it can choke.',
    right: '',
    visual: <RollPanel />,
  },
]

export function SafeFoodPrep() {
  return (
    <div className="food-grid">
      {panels.map((panel) => (
        <article className="food-card" key={panel.title}>
          <h3>{panel.title}</h3>
          {panel.visual}
          <p>
            <span className="food-bad">{panel.left}</span>
            {panel.right ? <span className="food-good">{panel.right}</span> : null}
          </p>
        </article>
      ))}
    </div>
  )
}
