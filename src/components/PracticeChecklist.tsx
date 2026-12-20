import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react'
import type { PracticeItem } from '../types'

type ItemStatus = 'done' | 'retry'

type PracticeChecklistProps = {
  items: PracticeItem[]
  ageToggle?: ReactNode
}

const SETUP_BANNER =
  'One person holds the phone, reads each prompt, and checks it off while the other practices the action (on a doll, pillow, or out loud). Review together at the end, then swap roles.'

export function PracticeChecklist({ items, ageToggle }: PracticeChecklistProps) {
  const headingId = useId()
  const reviewHeadingId = useId()
  const panelRef = useRef<HTMLElement>(null)
  const skipScroll = useRef(true)
  const [statuses, setStatuses] = useState<Record<string, ItemStatus>>({})
  const [view, setView] = useState<'checklist' | 'review'>('checklist')

  useEffect(() => {
    if (skipScroll.current) {
      skipScroll.current = false
      return
    }
    panelRef.current?.scrollIntoView({ block: 'start' })
  }, [view])

  const markedCount = useMemo(
    () => items.filter((item) => statuses[item.id]).length,
    [items, statuses],
  )
  const doneCount = items.filter((item) => statuses[item.id] === 'done').length
  const retryCount = items.filter((item) => statuses[item.id] === 'retry').length
  const skippedCount = items.length - markedCount
  const reviewItems = items.filter((item) => statuses[item.id] !== 'done')

  const setStatus = (id: string, next: ItemStatus) => {
    setStatuses((current) => {
      if (current[id] === next) {
        const copy = { ...current }
        delete copy[id]
        return copy
      }
      return { ...current, [id]: next }
    })
  }

  const resetChecklist = () => {
    setStatuses({})
    setView('checklist')
  }

  if (view === 'review') {
    return (
      <section ref={panelRef} className="practice-panel" aria-labelledby={reviewHeadingId}>
        {ageToggle}
        <article className="practice-review">
          <p className="eyebrow">Practice review</p>
          <h2 id={reviewHeadingId}>How this round went</h2>
          <p className="practice-score">
            {doneCount} of {items.length} nailed
          </p>
          <ul className="practice-summary">
            <li>
              <strong>{doneCount}</strong> marked Done
            </li>
            <li>
              <strong>{retryCount}</strong> need another try
            </li>
            <li>
              <strong>{skippedCount}</strong> left unchecked
            </li>
          </ul>
          {reviewItems.length > 0 ? (
            <div className="practice-review-list">
              <h3>Talk through these, then practice them again</h3>
              <ol>
                {reviewItems.map((item) => {
                  const status = statuses[item.id]
                  return (
                    <li key={item.id} className={status === 'retry' ? 'is-retry' : 'is-skipped'}>
                      <p className="practice-review-status">
                        {status === 'retry' ? 'Needs another try' : 'Skipped'}
                      </p>
                      <strong>{item.title}</strong>
                      <p>
                        <span>What to watch for:</span> {item.watchFor}
                      </p>
                    </li>
                  )
                })}
              </ol>
            </div>
          ) : (
            <div className="callout callout-calm">
              <strong>Every step was marked Done.</strong>
              <p>Swap roles and run the checklist again so both partners get a turn.</p>
            </div>
          )}
          <div className="practice-review-actions">
            <button type="button" className="btn" onClick={resetChecklist}>
              Swap Roles & Practice Again
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => setView('checklist')}>
              Back to Checklist
            </button>
          </div>
        </article>
      </section>
    )
  }

  return (
    <section ref={panelRef} className="practice-panel" aria-labelledby={headingId}>
      {ageToggle}
      <div className="practice-banner">
        <p>{SETUP_BANNER}</p>
      </div>
      <div className="practice-head">
        <div>
          <p className="eyebrow">Partner practice</p>
          <h2 id={headingId}>Hands-on checklist</h2>
        </div>
        <p className="practice-progress" aria-live="polite">
          {markedCount} of {items.length} checked
        </p>
      </div>
      <ol className="practice-list">
        {items.map((item, index) => {
          const status = statuses[item.id]
          return (
            <li
              key={item.id}
              className={`practice-item${status === 'done' ? ' is-done' : ''}${status === 'retry' ? ' is-retry' : ''}`}
            >
              <div className="practice-item-top">
                <span className="step-num">{index + 1}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>
                    <span>What to watch for:</span> {item.watchFor}
                  </p>
                </div>
              </div>
              <div className="practice-status" role="group" aria-label={`Status for ${item.title}`}>
                <button
                  type="button"
                  className={`practice-status-btn is-done${status === 'done' ? ' is-selected' : ''}`}
                  aria-pressed={status === 'done'}
                  onClick={() => setStatus(item.id, 'done')}
                >
                  Done
                </button>
                <button
                  type="button"
                  className={`practice-status-btn is-retry${status === 'retry' ? ' is-selected' : ''}`}
                  aria-pressed={status === 'retry'}
                  onClick={() => setStatus(item.id, 'retry')}
                >
                  Needs another try
                </button>
              </div>
            </li>
          )
        })}
      </ol>
      <div className="practice-finish">
        <button type="button" className="btn" onClick={() => setView('review')}>
          Finish & Review
        </button>
      </div>
      <p className="source-note">
        Practice on a doll, pillow, or out loud. This checklist is not a substitute for a certified
        infant CPR and first-aid class.
      </p>
    </section>
  )
}
