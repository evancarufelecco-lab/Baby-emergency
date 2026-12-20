import { Link, Navigate, useParams } from 'react-router-dom'
import { getEmergencyTopic } from '../data/emergency'

export function EmergencyTopicPage() {
  const { topic: slug } = useParams()
  const topic = slug ? getEmergencyTopic(slug) : undefined

  if (!topic) {
    return <Navigate to="/emergency" replace />
  }

  return (
    <>
      <Link className="breadcrumb" to="/emergency">
        ← Emergency choices
      </Link>
      <section className="emergency-hero">
        <p className="eyebrow">Immediate steps</p>
        <h1>{topic.title}</h1>
        <p className="lede">{topic.urgency}</p>
        <div className="number-row">
          <a className="number-btn number-911" href="tel:911">
            Call 911
            <span>Stay on the line</span>
          </a>
          {topic.slug === 'poisoning' ? (
            <a className="number-btn number-poison" href="tel:18002221222">
              Poison Control
              <span>1-800-222-1222</span>
            </a>
          ) : (
            <Link className="number-btn number-poison" to={topic.prepPath}>
              Full prep guide
              <span>Read the complete steps</span>
            </Link>
          )}
        </div>
      </section>

      {topic.extra ? (
        <div className="callout callout-urgent">
          <strong>Age matters</strong>
          <p>{topic.extra}</p>
        </div>
      ) : null}

      <section className="section">
        <ol className="steps">
          {topic.steps.map((step, index) => (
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

      <div className="inline-actions">
        <Link className="btn btn-secondary" to={topic.prepPath}>
          Open the full prep guide
        </Link>
      </div>
    </>
  )
}
