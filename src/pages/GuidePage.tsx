import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { GuideNextSteps } from '../components/GuideNextSteps'
import { PracticeChecklist } from '../components/PracticeChecklist'
import { PrepTabBar } from '../components/PrepTabBar'
import { QuizCard } from '../components/QuizCard'
import { Walkthrough } from '../components/Walkthrough'
import { getGuide } from '../data/guides'
import { getPractice } from '../data/practice'
import { getQuiz } from '../data/quizzes'
import { usePrepTab } from '../hooks/usePrepTab'

export function GuidePage() {
  const { slug } = useParams()
  const guide = slug ? getGuide(slug) : undefined
  const quiz = slug ? getQuiz(slug) : undefined
  const practice = slug ? getPractice(slug) : undefined
  const { tab, setTab } = usePrepTab()
  const [walkthrough, setWalkthrough] = useState(false)

  if (!guide) {
    return <Navigate to="/" replace />
  }

  return (
    <>
      <Link className="breadcrumb" to="/">
        ← All prep guides
      </Link>
      <section className="hero">
        <div>
          <p className="eyebrow">{guide.eyebrow}</p>
          <h1>{guide.title}</h1>
          <p className="lede">{guide.summary}</p>
        </div>
        <div className="hero-actions">
          <button type="button" className="btn" onClick={() => setWalkthrough(true)}>
            Quick walkthrough
          </button>
          <a className="btn btn-urgent" href="tel:911">
            Call 911
          </a>
        </div>
      </section>

      <PrepTabBar tab={tab} onTabChange={setTab} />

      <div
        className="prep-tab-panel"
        role="tabpanel"
        id="prep-panel-guide"
        aria-labelledby="prep-tab-guide"
        hidden={tab !== 'guide'}
      >
          <section className="section">
            <div className="two-col">
              <article className="panel">
                <h2>Prevention</h2>
                <ul className="bullet-list">
                  {guide.prevention.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
              <article className="panel">
                <h2>Things to check</h2>
                <ul className="bullet-list">
                  {guide.warningSigns.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            </div>
          </section>

          <section className="section">
            <div className="section-head">
              <h2>Step-by-step response</h2>
              <p>Read these in order. If the situation is life-threatening, call 911 first.</p>
            </div>
            <div className="inline-actions" style={{ marginBottom: 14 }}>
              <button type="button" className="btn" onClick={() => setWalkthrough(true)}>
                Start quick walkthrough
              </button>
            </div>
            <ol className="steps">
              {guide.steps.map((step, index) => (
                <li className="step-card" key={step.title}>
                  <span className="step-num">{index + 1}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="section">
            <article className="panel">
              <h2>Keep in mind</h2>
              <ul className="bullet-list">
                {guide.notes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </section>

        <GuideNextSteps onTabChange={setTab} />
      </div>

      {practice ? (
        <div
          className="prep-tab-panel"
          role="tabpanel"
          id="prep-panel-practice"
          aria-labelledby="prep-tab-practice"
          hidden={tab !== 'practice'}
        >
          <PracticeChecklist key={guide.slug} items={practice} />
        </div>
      ) : null}

      {quiz ? (
        <div
          className="prep-tab-panel"
          role="tabpanel"
          id="prep-panel-quiz"
          aria-labelledby="prep-tab-quiz"
          hidden={tab !== 'quiz'}
        >
          <QuizCard key={guide.slug} questions={quiz} />
        </div>
      ) : null}

      {walkthrough ? (
        <Walkthrough
          title={`${guide.title} steps`}
          steps={guide.steps}
          onClose={() => setWalkthrough(false)}
        />
      ) : null}
    </>
  )
}
