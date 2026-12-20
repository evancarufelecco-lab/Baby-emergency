import toddlerChoking from '../../assets/illustrations/toddler-choking.jpg'
import { IllustrationImage } from './IllustrationImage'

export function ToddlerBackBlows() {
  return (
    <svg viewBox="0 0 420 360" role="img" aria-labelledby="toddler-back-title toddler-back-desc">
      <title id="toddler-back-title">Toddler back blows</title>
      <desc id="toddler-back-desc">
        A child leans forward while a caregiver standing behind gives back blows between the
        shoulder blades.
      </desc>
      <rect width="420" height="360" fill="#F7F3EB" />

      <circle cx="112" cy="156" r="28" fill="#E8C4A8" stroke="#243044" strokeWidth="2.5" />
      <path d="M88 148c8-20 40-20 48 2-10-8-36-8-48-2z" fill="#3A312A" />
      <path
        d="M132 178c36 16 70 54 92 112"
        fill="none"
        stroke="#6F9E90"
        strokeWidth="36"
        strokeLinecap="round"
      />
      <path d="M176 246v78" stroke="#4A5562" strokeWidth="14" strokeLinecap="round" />
      <path d="M204 258v70" stroke="#4A5562" strokeWidth="14" strokeLinecap="round" />
      <path d="M150 214c-22 8-34 28-30 50" stroke="#E8C4A8" strokeWidth="13" strokeLinecap="round" />

      <circle cx="300" cy="96" r="26" fill="#E6BC9A" stroke="#243044" strokeWidth="2.5" />
      <path d="M278 88c8-18 38-18 44 2-10-8-34-8-44-2z" fill="#3A312A" />
      <rect x="274" y="124" width="52" height="112" rx="22" fill="#3D6B62" stroke="#243044" strokeWidth="2.5" />
      <path d="M276 168h-78" stroke="#E6BC9A" strokeWidth="18" strokeLinecap="round" />
      <circle cx="190" cy="176" r="16" fill="#E6BC9A" stroke="#243044" strokeWidth="2.5" />
      <circle cx="190" cy="176" r="18" fill="none" stroke="#2F6B5C" strokeWidth="4" />
      <path d="M288 236v84" stroke="#4A5562" strokeWidth="15" strokeLinecap="round" />
      <path d="M312 236v84" stroke="#4A5562" strokeWidth="15" strokeLinecap="round" />
    </svg>
  )
}

export function ToddlerAbdominalThrusts() {
  return (
    <IllustrationImage
      src={toddlerChoking}
      alt="A caregiver kneels behind a standing toddler and places both hands on the abdomen to give abdominal thrusts."
    />
  )
}
