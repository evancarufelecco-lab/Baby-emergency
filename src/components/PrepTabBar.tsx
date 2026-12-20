import { useRef } from 'react'
import type { PrepTab } from '../types'

const TABS: Array<{ id: PrepTab; label: string }> = [
  { id: 'guide', label: 'Guide' },
  { id: 'practice', label: 'Practice' },
  { id: 'quiz', label: 'Quiz' },
]

type PrepTabBarProps = {
  tab: PrepTab
  onTabChange: (tab: PrepTab) => void
}

export function PrepTabBar({ tab, onTabChange }: PrepTabBarProps) {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  const focusTab = (index: number) => {
    const next = TABS[index]
    if (!next) return
    onTabChange(next.id)
    tabRefs.current[index]?.focus()
  }

  return (
    <div className="prep-tabs" role="tablist" aria-label="Guide sections">
      {TABS.map((item, index) => {
        const selected = tab === item.id
        return (
          <button
            key={item.id}
            ref={(node) => {
              tabRefs.current[index] = node
            }}
            type="button"
            role="tab"
            id={`prep-tab-${item.id}`}
            aria-selected={selected}
            aria-controls={`prep-panel-${item.id}`}
            tabIndex={selected ? 0 : -1}
            className={`prep-tab${selected ? ' is-active' : ''}`}
            onClick={() => onTabChange(item.id)}
            onKeyDown={(event) => {
              if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
                event.preventDefault()
                focusTab((index + 1) % TABS.length)
              } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
                event.preventDefault()
                focusTab((index - 1 + TABS.length) % TABS.length)
              } else if (event.key === 'Home') {
                event.preventDefault()
                focusTab(0)
              } else if (event.key === 'End') {
                event.preventDefault()
                focusTab(TABS.length - 1)
              }
            }}
          >
            {item.label}
          </button>
        )
      })}
    </div>
  )
}
