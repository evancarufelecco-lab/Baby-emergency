import { useEffect, useId, useRef, useState } from 'react'
import type { GuideStep } from '../types'

type WalkthroughProps = {
  title: string
  steps: GuideStep[]
  onClose: () => void
}

export function Walkthrough({ title, steps, onClose }: WalkthroughProps) {
  const [index, setIndex] = useState(0)
  const headingId = useId()
  const closeRef = useRef<HTMLButtonElement>(null)
  const step = steps[index]
  const progress = ((index + 1) / steps.length) * 100

  useEffect(() => {
    document.body.classList.add('walkthrough-open')
    closeRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') setIndex((value) => Math.min(value + 1, steps.length - 1))
      if (event.key === 'ArrowLeft') setIndex((value) => Math.max(value - 1, 0))
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('walkthrough-open')
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose, steps.length])

  if (!step) return null

  return (
    <div className="walkthrough" role="dialog" aria-modal="true" aria-labelledby={headingId}>
      <div className="walkthrough-panel">
        <div className="walkthrough-top">
          <p className="eyebrow">
            Quick walkthrough · Step {index + 1} of {steps.length}
          </p>
          <button ref={closeRef} type="button" className="btn btn-ghost" onClick={onClose}>
            Close
          </button>
        </div>
        <div className="progress" aria-hidden="true">
          <span style={{ width: `${progress}%` }} />
        </div>
        <h2 id={headingId}>{step.title}</h2>
        <p className="lede">{step.detail}</p>
        <p className="source-note">{title}</p>
        <div className="walkthrough-nav">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setIndex((value) => Math.max(value - 1, 0))}
            disabled={index === 0}
          >
            Back
          </button>
          {index < steps.length - 1 ? (
            <button
              type="button"
              className="btn"
              onClick={() => setIndex((value) => Math.min(value + 1, steps.length - 1))}
            >
              Next step
            </button>
          ) : (
            <button type="button" className="btn" onClick={onClose}>
              Done
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
