import { Link } from 'react-router-dom'
import { guides } from '../data/guides'
import { Icon } from '../components/Icons'

function iconForSlug(slug: string) {
  switch (slug) {
    case 'safe-sleep':
      return 'sleep' as const
    case 'infant-cpr':
      return 'cpr' as const
    case 'fever':
      return 'fever' as const
    case 'burns-falls':
      return 'injury' as const
    case 'poisoning':
      return 'poison' as const
    default:
      return 'allergy' as const
  }
}

export function PrepHome() {
  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">Prep</p>
          <h1>Prepare calmly, before you need to.</h1>
          <p className="lede">
            Clear, practical guides for the baby emergencies parents most want to be ready for.
            Start with choking, then review sleep, CPR, fever, injuries, poisoning, and allergies.
          </p>
        </div>
        <div className="hero-actions">
          <Link className="btn" to="/prep/choking">
            Open the choking guide
          </Link>
          <Link className="btn btn-secondary" to="/emergency">
            I need help now
          </Link>
        </div>
      </section>

      <section className="section" aria-labelledby="guides-heading">
        <div className="section-head">
          <h2 id="guides-heading">Safety and emergency guides</h2>
          <p>Each guide covers prevention, warning signs, and step-by-step response.</p>
        </div>
        <div className="card-grid">
          <Link className="guide-card featured" to="/prep/choking">
            <span className="icon-badge">
              <Icon name="choking" />
            </span>
            <span>
              <h3>Choking</h3>
              <p>
                Flagship guide: infant and toddler first aid, illustrated holds, prevention, and a
                quick walkthrough.
              </p>
            </span>
            <span className="chevron" aria-hidden="true">
              ›
            </span>
          </Link>
          {guides.map((guide) => (
            <Link key={guide.slug} className="guide-card" to={`/prep/${guide.slug}`}>
              <span className="icon-badge">
                <Icon name={iconForSlug(guide.slug)} />
              </span>
              <span>
                <h3>{guide.title}</h3>
                <p>{guide.cardBlurb}</p>
              </span>
              <span className="chevron" aria-hidden="true">
                ›
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
