import type { PrepTab } from '../types'

type GuideNextStepsProps = {
  onTabChange: (tab: PrepTab) => void
}

export function GuideNextSteps({ onTabChange }: GuideNextStepsProps) {
  return (
    <p className="guide-next-steps">
      Ready to test yourself?{' '}
      <button type="button" className="text-link" onClick={() => onTabChange('practice')}>
        Switch to Practice
      </button>{' '}
      or{' '}
      <button type="button" className="text-link" onClick={() => onTabChange('quiz')}>
        Quiz
      </button>
      .
    </p>
  )
}
