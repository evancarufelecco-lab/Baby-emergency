import { useSearchParams } from 'react-router-dom'
import type { PrepTab } from '../types'

export function parsePrepTab(value: string | null): PrepTab {
  if (value === 'practice' || value === 'quiz') return value
  return 'guide'
}

export function usePrepTab() {
  const [searchParams, setSearchParams] = useSearchParams()
  const tab = parsePrepTab(searchParams.get('tab'))

  const setTab = (next: PrepTab) => {
    const params = new URLSearchParams(searchParams)
    if (next === 'guide') params.delete('tab')
    else params.set('tab', next)
    setSearchParams(params)
    window.scrollTo(0, 0)
  }

  return { tab, setTab }
}
