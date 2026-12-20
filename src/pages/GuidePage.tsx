import { Link, Navigate, useParams } from 'react-router-dom'
import { QuizCard } from '../components/QuizCard'
import { getGuide } from '../data/guides'
import { getQuiz } from '../data/quizzes'

export function GuidePage() {
  const { slug } = useParams()
  const guide = slug ? getGuide(slug) : undefined
  const quiz = slug ? getQuiz(slug) : undefined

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
          <Link className="btn btn-urgent" to="/emergency">
            Emergency help
          </Link>
        </div>
      </section>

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

      {quiz ? <QuizCard key={guide.slug} questions={quiz} /> : null}
    </>
  )
}
