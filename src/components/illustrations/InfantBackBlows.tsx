export function InfantBackBlows() {
  return (
    <svg
      viewBox="0 0 640 400"
      role="img"
      aria-labelledby="infant-back-title infant-back-desc"
    >
      <title id="infant-back-title">Infant face-down forearm hold for 5 back blows</title>
      <desc id="infant-back-desc">
        A seated adult holds an infant face-down along the forearm. The infant’s head is lower than
        the chest and the jaw is supported. The other hand gives back blows between the shoulder
        blades.
      </desc>
      <rect width="640" height="400" fill="#F7F3EB" />

      <rect x="36" y="286" width="230" height="16" rx="6" fill="#D7C7B0" />
      <rect x="52" y="302" width="16" height="72" rx="4" fill="#CDBDA6" />
      <rect x="226" y="302" width="16" height="72" rx="4" fill="#CDBDA6" />

      <circle cx="118" cy="72" r="32" fill="#E6BC9A" stroke="#243044" strokeWidth="2.5" />
      <path d="M88 64c8-26 54-28 62 0-10-10-44-12-62 0z" fill="#3A312A" />
      <path
        d="M84 108c10-18 60-18 72 6 10 30 8 74-6 102H88C74 188 72 142 84 108z"
        fill="#3D6B62"
        stroke="#243044"
        strokeWidth="2.5"
      />
      <path
        d="M88 214h168c18 0 28 10 28 24v16H88z"
        fill="#4A5562"
        stroke="#243044"
        strokeWidth="2.5"
      />

      {/* supporting forearm, clearly sloping down */}
      <path
        d="M176 176c70 28 150 70 250 128"
        fill="none"
        stroke="#E6BC9A"
        strokeWidth="30"
        strokeLinecap="round"
      />
      <ellipse cx="468" cy="318" rx="30" ry="18" fill="#E6BC9A" stroke="#243044" strokeWidth="2.5" />

      {/* infant: back up, head at the low end */}
      <ellipse
        cx="318"
        cy="236"
        rx="98"
        ry="34"
        fill="#6F9E90"
        stroke="#243044"
        strokeWidth="2.5"
        transform="rotate(26 318 236)"
      />
      <circle cx="430" cy="300" r="30" fill="#E8C4A8" stroke="#243044" strokeWidth="2.5" />
      <path d="M410 286c12-14 34-12 42 8-12-6-30-4-42-8z" fill="#3A312A" />
      <path d="M448 308c8 2 12 8 10 14" stroke="#C99572" strokeWidth="2.5" fill="none" />
      <path d="M228 206c-20 12-34 32-36 54" stroke="#E8C4A8" strokeWidth="16" strokeLinecap="round" />
      <path d="M244 222c-18 14-28 34-28 54" stroke="#E8C4A8" strokeWidth="16" strokeLinecap="round" />

      {/* striking arm */}
      <path
        d="M150 124c42 14 90 44 128 92"
        fill="none"
        stroke="#E6BC9A"
        strokeWidth="20"
        strokeLinecap="round"
      />
      <ellipse
        cx="300"
        cy="222"
        rx="20"
        ry="14"
        fill="#E6BC9A"
        stroke="#243044"
        strokeWidth="2.5"
        transform="rotate(32 300 222)"
      />
      <circle cx="306" cy="224" r="16" fill="none" stroke="#2F6B5C" strokeWidth="4" />

      {/* slope guide */}
      <path d="M250 214 L470 318" stroke="#2F6B5C" strokeWidth="2.5" strokeDasharray="7 6" />
      <path d="M492 250v62" stroke="#2F6B5C" strokeWidth="3.5" />
      <path d="M483 300l9 14 9-14" fill="#2F6B5C" />

      <g fontFamily="Source Sans 3, sans-serif" fontWeight="700" fontSize="18" fill="#fff">
        <circle cx="40" cy="40" r="18" fill="#2F6B5C" />
        <text x="40" y="46" textAnchor="middle">1</text>
        <circle cx="548" cy="214" r="18" fill="#2F6B5C" />
        <text x="548" y="220" textAnchor="middle">2</text>
        <circle cx="306" cy="168" r="18" fill="#2F6B5C" />
        <text x="306" y="174" textAnchor="middle">3</text>
        <circle cx="548" cy="318" r="18" fill="#2F6B5C" />
        <text x="548" y="324" textAnchor="middle">4</text>
      </g>
    </svg>
  )
}
