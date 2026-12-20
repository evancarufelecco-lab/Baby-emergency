import { Link, Outlet, useLocation } from 'react-router-dom'
import { Icon } from './Icons'
import { ScrollToTop } from './ScrollToTop'

export function Layout() {
  const location = useLocation()
  const onEmergency = location.pathname.startsWith('/emergency')
  const onPrep = !onEmergency

  return (
    <div className="app-shell">
      <ScrollToTop />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="header-inner">
          <Link to="/" className="brand">
            <span className="brand-mark">
              <Icon name="heart" />
            </span>
            <span className="brand-text">
              <span className="brand-name">CareNest</span>
              <span className="brand-tag">Baby safety, calmly prepared</span>
            </span>
          </Link>
          <nav className="tabs" aria-label="Primary">
            <Link
              to="/"
              className={`tab${onPrep ? ' is-active' : ''}`}
              aria-current={onPrep ? 'page' : undefined}
            >
              Prep
            </Link>
            <Link
              to="/emergency"
              className={`tab tab-emergency${onEmergency ? ' is-active' : ''}`}
              aria-current={onEmergency ? 'page' : undefined}
            >
              Emergency
            </Link>
          </nav>
        </div>
      </header>
      <main id="main" className="page">
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="footer-inner">
          <p className="disclaimer">
            CareNest is an informational quick-reference resource for parents and caregivers. It is
            not a substitute for emergency services, professional medical advice, or certified infant
            CPR and first-aid training. If a baby or child may be in danger, call 911 or your local
            emergency number immediately.
          </p>
          <p className="footer-meta">
            Guidance is a plain-language summary of publicly available recommendations from the
            American Heart Association, American Red Cross, and American Academy of Pediatrics.
            U.S. numbers: 911 and Poison Control 1-800-222-1222.
          </p>
        </div>
      </footer>
    </div>
  )
}
