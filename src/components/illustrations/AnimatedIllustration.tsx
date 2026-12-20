import { useState } from 'react'

type AnimatedIllustrationProps = {
  animatedSrc: string
  staticSrc: string
  alt: string
  label: string
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function AnimatedIllustration({
  animatedSrc,
  staticSrc,
  alt,
  label,
}: AnimatedIllustrationProps) {
  const [playing, setPlaying] = useState(() => !prefersReducedMotion())
  const src = playing ? animatedSrc : staticSrc
  const action = playing ? 'Pause' : 'Play'

  return (
    <div className="animated-illustration">
      <div className="illustration-frame">
        <img
          key={src}
          src={src}
          alt={alt}
          width={1152}
          height={864}
          loading="eager"
          decoding="async"
        />
      </div>
      <div className="demo-controls">
        <button
          type="button"
          className="demo-toggle"
          aria-pressed={playing}
          aria-label={`${action} ${label}`}
          onClick={() => setPlaying((current) => !current)}
        >
          {action}
        </button>
      </div>
    </div>
  )
}
