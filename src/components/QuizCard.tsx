import { useEffect, useId, useRef, useState } from 'react'
import type { QuizQuestion } from '../types'

type QuizPhase = 'start' | 'question' | 'results'

type QuizCardProps = {
  questions: QuizQuestion[]
}

function questionCountLabel(count: number) {
  return `${count} quick question${count === 1 ? '' : 's'} to lock in what you just read`
}

function resultsMessage(score: number, total: number) {
  if (score === total) {
    return 'You remembered the key steps. Keep this guide handy, and consider a certified class for hands-on practice.'
  }
  if (score >= Math.ceil(total * 0.6)) {
    return 'Strong recall. Review the missed takeaways below, then retake if you want another pass.'
  }
  return 'A few points are worth another look. Use the recap below, then retake when you are ready.'
}

export function QuizCard({ questions }: QuizCardProps) {
  const headingId = useId()
  const liveId = useId()
  const startRef = useRef<HTMLButtonElement>(null)
  const questionHeadingRef = useRef<HTMLHeadingElement>(null)
  const nextRef = useRef<HTMLButtonElement>(null)
  const resultsHeadingRef = useRef<HTMLHeadingElement>(null)
  const shouldFocusStart = useRef(false)

  const [phase, setPhase] = useState<QuizPhase>('start')
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [answers, setAnswers] = useState<Array<number | null>>(() => questions.map(() => null))

  const total = questions.length
  const question = questions[index]
  const answered = selected !== null
  const score = answers.reduce<number>((sum, answer, questionIndex) => {
    const item = questions[questionIndex]
    return item && answer === item.correctIndex ? sum + 1 : sum
  }, 0)
  const progress = total === 0 ? 0 : ((index + (answered ? 1 : 0)) / total) * 100

  useEffect(() => {
    if (phase === 'start' && shouldFocusStart.current) {
      startRef.current?.focus()
      shouldFocusStart.current = false
    }
    if (phase === 'question' && !answered) questionHeadingRef.current?.focus()
    if (phase === 'question' && answered) nextRef.current?.focus()
    if (phase === 'results') resultsHeadingRef.current?.focus()
  }, [phase, index, answered])

  const reset = () => {
    shouldFocusStart.current = true
    setPhase('start')
    setIndex(0)
    setSelected(null)
    setAnswers(questions.map(() => null))
  }

  const start = () => {
    setPhase('question')
    setIndex(0)
    setSelected(null)
    setAnswers(questions.map(() => null))
  }

  const choose = (choiceIndex: number) => {
    if (answered || !question) return
    setSelected(choiceIndex)
    setAnswers((current) => {
      const next = [...current]
      next[index] = choiceIndex
      return next
    })
  }

  const goNext = () => {
    if (!answered) return
    if (index >= total - 1) {
      setPhase('results')
      return
    }
    setIndex((value) => value + 1)
    setSelected(null)
  }

  if (total === 0) return null

  return (
    <section className="section quiz-section" aria-labelledby={headingId}>
      <article className="quiz-card">
        <div className="quiz-card-head">
          <p className="eyebrow">Quick check</p>
          <h2 id={headingId}>Quick Readiness Check</h2>
        </div>

        {phase === 'start' ? (
          <div className="quiz-start">
            <p className="quiz-lead">{questionCountLabel(total)}</p>
            <button ref={startRef} type="button" className="btn" onClick={start}>
              Start
            </button>
          </div>
        ) : null}

        {phase === 'question' && question ? (
          <div className="quiz-question">
            <div className="quiz-progress-row">
              <p className="quiz-progress-label">
                Question {index + 1} of {total}
              </p>
              <p className="quiz-progress-meta">{answered ? 'Answer recorded' : 'Choose one'}</p>
            </div>
            <div
              className="progress"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={total}
              aria-valuenow={index + (answered ? 1 : 0)}
              aria-label={`Quiz progress, question ${index + 1} of ${total}`}
            >
              <span style={{ width: `${progress}%` }} />
            </div>
            <h3 ref={questionHeadingRef} tabIndex={-1} className="quiz-prompt">
              {question.prompt}
            </h3>
            <div className="quiz-choices" role="group" aria-label="Answer choices">
              {question.choices.map((choice, choiceIndex) => {
                const isSelected = selected === choiceIndex
                const isCorrect = choiceIndex === question.correctIndex
                let stateClass = ''
                if (answered && isCorrect) stateClass = ' is-correct'
                else if (answered && isSelected && !isCorrect) stateClass = ' is-incorrect'

                return (
                  <button
                    key={choice}
                    type="button"
                    className={`quiz-choice${stateClass}`}
                    onClick={() => choose(choiceIndex)}
                    disabled={answered}
                    aria-pressed={isSelected}
                  >
                    <span className="quiz-choice-marker" aria-hidden="true">
                      {String.fromCharCode(65 + choiceIndex)}
                    </span>
                    <span>{choice}</span>
                  </button>
                )
              })}
            </div>
            {answered ? (
              <div
                className={`callout ${selected === question.correctIndex ? 'callout-calm' : 'callout-urgent'}`}
                role="status"
              >
                <strong>{selected === question.correctIndex ? 'That’s right.' : 'Not quite.'}</strong>
                <p>{question.explanation}</p>
              </div>
            ) : null}
            {answered ? (
              <div className="quiz-actions">
                <button ref={nextRef} type="button" className="btn" onClick={goNext}>
                  {index >= total - 1 ? 'See results' : 'Next'}
                </button>
              </div>
            ) : null}
          </div>
        ) : null}

        {phase === 'results' ? (
          <div className="quiz-results">
            <p className="quiz-score" aria-hidden="true">
              {score} / {total}
            </p>
            <h3 ref={resultsHeadingRef} tabIndex={-1}>
              You scored {score} out of {total}
            </h3>
            <p className="quiz-lead">{resultsMessage(score, total)}</p>
            <ol className="quiz-recap">
              {questions.map((item, questionIndex) => {
                const answer = answers[questionIndex]
                const correct = answer === item.correctIndex
                return (
                  <li
                    key={item.prompt}
                    className={`quiz-recap-item${correct ? ' is-correct' : ' is-incorrect'}`}
                  >
                    <p className="quiz-recap-status">{correct ? 'Correct' : 'Missed'}</p>
                    <p className="quiz-recap-prompt">{item.prompt}</p>
                    {correct ? (
                      <p className="quiz-recap-detail">{item.explanation}</p>
                    ) : (
                      <p className="quiz-recap-detail">
                        <strong>Key takeaway:</strong> {item.takeaway}
                      </p>
                    )}
                  </li>
                )
              })}
            </ol>
            <div className="quiz-actions">
              <button type="button" className="btn" onClick={reset}>
                Retake
              </button>
            </div>
          </div>
        ) : null}

        <p id={liveId} className="visually-hidden" aria-live="polite">
          {phase === 'question' && question
            ? answered
              ? `${selected === question.correctIndex ? 'Correct' : 'Incorrect'}. ${question.explanation}`
              : `Question ${index + 1} of ${total}`
            : phase === 'results'
              ? `Quiz complete. You scored ${score} out of ${total}.`
              : ''}
        </p>
      </article>
    </section>
  )
}
