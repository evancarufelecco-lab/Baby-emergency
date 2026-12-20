import { Link } from 'react-router-dom'
import { emergencyTopics } from '../data/emergency'

export function EmergencyHome() {
  return (
    <>
      <section className="emergency-hero">
        <p className="eyebrow">Emergency</p>
        <h1>I need help now</h1>
        <p className="lede">
          Choose what is happening. If the baby is not breathing, is choking and cannot cry, or you
          are unsure, call 911 first.
        </p>
        <div className="number-row">
          <a className="number-btn number-911" href="tel:911">
            Call 911
            <span>Emergency services</span>
          </a>
          <a className="number-btn number-poison" href="tel:18002221222">
            Poison Control
            <span>1-800-222-1222</span>
          </a>
        </div>
      </section>

      <section className="section" aria-labelledby="triage-heading">
        <div className="section-head">
          <h2 id="triage-heading">What is happening?</h2>
          <p>One tap opens the immediate steps.</p>
        </div>
        <div className="triage-grid">
          {emergencyTopics.map((topic) => (
            <Link key={topic.slug} className="triage-card" to={`/emergency/${topic.slug}`}>
              <strong>{topic.title}</strong>
              <span>{topic.prompt}</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
