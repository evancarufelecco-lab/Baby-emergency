import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  chokingChecks,
  chokingDonts,
  chokingPrevention,
  mildChokingSteps,
  stepsForAge,
} from '../data/choking'
import type { AgeGroup } from '../types'
import { InfantBackBlows } from '../components/illustrations/InfantBackBlows'
import { InfantChestThrusts } from '../components/illustrations/InfantChestThrusts'
import { ToddlerAbdominalThrusts } from '../components/illustrations/ToddlerChoking'
import { SafeFoodPrep } from '../components/illustrations/SafeFoodPrep'
import { GuideNextSteps } from '../components/GuideNextSteps'
import { PracticeChecklist } from '../components/PracticeChecklist'
import { PrepTabBar } from '../components/PrepTabBar'
import { QuizCard } from '../components/QuizCard'
import { Walkthrough } from '../components/Walkthrough'
import { chokingPracticeForAge } from '../data/practice'
import { quizzes } from '../data/quizzes'
import { usePrepTab } from '../hooks/usePrepTab'

const infantOfficialVideos = [
  {
    href: 'https://www.youtube.com/watch?v=ShaNuST_58A',
    label: 'Watch American Red Cross: Responsive Infant Choking (2:14)',
  },
  {
    href: 'https://www.youtube.com/watch?v=NF9oSpXt19c',
    label: 'Watch American Red Cross: Unresponsive Infant Choking (0:41)',
  },
  {
    href: 'https://www.redcross.org/take-a-class/resources/learn-first-aid/infant-choking',
    label: 'Red Cross Infant Choking Reference',
  },
]

const toddlerOfficialVideos = [
  {
    href: 'https://www.youtube.com/watch?v=FNYRhMQxRIQ',
    label: 'Watch American Heart Association: Child Choking Demo (4:23)',
  },
  {
    href: 'https://www.redcross.org/take-a-class/resources/learn-first-aid/adult-child-choking',
    label: 'Red Cross Child Choking Reference',
  },
]

export function ChokingGuide() {
  const [searchParams, setSearchParams] = useSearchParams()
  const age: AgeGroup = searchParams.get('age') === 'toddler' ? 'toddler' : 'infant'
  const { tab, setTab } = usePrepTab()
  const [check, setCheck] = useState<'mild' | 'severe' | null>(null)
  const [walkthrough, setWalkthrough] = useState(false)

  const setAge = (next: AgeGroup) => {
    const params = new URLSearchParams(searchParams)
    if (next === 'toddler') params.set('age', 'toddler')
    else params.delete('age')
    setSearchParams(params, { replace: true })
  }
  const steps = useMemo(() => stepsForAge(age), [age])
  const ageLabel = age === 'infant' ? 'Infant · under 1 year' : 'Toddler · 1 year and older'
  const officialVideos = age === 'infant' ? infantOfficialVideos : toddlerOfficialVideos
  const practiceItems = chokingPracticeForAge(age)
  const ageToggle = (
    <div className="age-toggle" role="group" aria-label="Age group">
      <button type="button" aria-pressed={age === 'infant'} onClick={() => setAge('infant')}>
        Infant · under 1 year
      </button>
      <button type="button" aria-pressed={age === 'toddler'} onClick={() => setAge('toddler')}>
        Toddler · 1 year and older
      </button>
    </div>
  )

  return (
    <>
      <Link className="breadcrumb" to="/">
        ← All prep guides
      </Link>
      <section className="hero">
        <div>
          <p className="eyebrow">Flagship guide</p>
          <h1>Choking first aid</h1>
          <p className="lede">
            If a baby can cough or cry, encourage coughing. If they cannot breathe, cry, or make
            sound, start age-specific first aid and call 911. Choose the age group that matches the
            child in front of you.
          </p>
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
      {ageToggle}

      <section className="section" aria-labelledby="check-heading">
        <div className="section-head">
          <h2 id="check-heading">Things to check first</h2>
          <p>Tap the description that matches what you see and hear.</p>
        </div>
        <div className="check-grid">
          <button
            type="button"
            className={`check-card calm${check === 'mild' ? ' is-open' : ''}`}
            aria-pressed={check === 'mild'}
            onClick={() => setCheck('mild')}
          >
            <strong>{chokingChecks.mild.title}</strong>
            <p>{chokingChecks.mild.detail}</p>
          </button>
          <button
            type="button"
            className={`check-card urgent${check === 'severe' ? ' is-open' : ''}`}
            aria-pressed={check === 'severe'}
            onClick={() => setCheck('severe')}
          >
            <strong>{chokingChecks.severe.title}</strong>
            <p>{chokingChecks.severe.detail}</p>
          </button>
        </div>
        {check === 'mild' ? (
          <div className="callout callout-calm">
            <strong>Encourage coughing. Do not intervene yet.</strong>
            <p>
              Stay close and let them try to clear the object. If the cough becomes weak, silent, or
              they cannot breathe, switch to severe choking care immediately.
            </p>
          </div>
        ) : null}
        {check === 'severe' ? (
          <div className="callout callout-urgent">
            <strong>Act immediately and call 911.</strong>
            <p>
              Start {age === 'infant' ? 'infant back blows and chest thrusts' : 'back blows and abdominal thrusts'} now.
              Use the illustrated steps below, or open the quick walkthrough.
            </p>
          </div>
        ) : null}
      </section>

      {check === 'mild' ? (
        <section className="section">
          <div className="section-head">
            <h2>If they can cough or cry</h2>
          </div>
          <ol className="steps">
            {mildChokingSteps.map((step, index) => (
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
      ) : null}

      <section className="section" aria-labelledby="holds-heading">
        <div className="section-head">
          <h2 id="holds-heading">How to hold and help · {ageLabel}</h2>
          <p>
            {age === 'infant'
              ? 'Infants get 5 back blows and 5 chest thrusts. Do not use abdominal thrusts under 1 year.'
              : 'Children 1 year and older get 5 back blows and 5 abdominal thrusts.'}
          </p>
        </div>
        <div className={age === 'infant' ? 'diagram-grid' : 'diagram-grid diagram-grid-stack'}>
          {age === 'infant' ? (
            <>
              <figure className="diagram-card">
                <InfantBackBlows />
                <figcaption className="figure-caption">
                  Sit and rest the supporting forearm on your thigh. Hold the infant face-down with
                  the head lower than the chest, support the jaw without squeezing the neck, and
                  give 5 firm back blows between the shoulder blades.
                </figcaption>
              </figure>
              <figure className="diagram-card">
                <InfantChestThrusts />
                <figcaption className="figure-caption">
                  Turn the infant face-up, still supported, with the head lower than the chest.
                  Place two fingers just below the nipple line and give 5 chest thrusts.
                </figcaption>
              </figure>
            </>
          ) : (
            <>
              <article className="panel">
                <h3>Back blows</h3>
                <p className="muted">
                  Help the child lean forward. Support the chest with one arm and give 5 firm back
                  blows between the shoulder blades.
                </p>
              </article>
              <figure className="diagram-card">
                <ToddlerAbdominalThrusts />
                <figcaption className="figure-caption">
                  Kneel behind the toddler. Place a fist just above the navel, then thrust inward
                  and up.
                </figcaption>
              </figure>
            </>
          )}
        </div>
        {age === 'toddler' ? (
          <p className="source-note">
            Alternate 5 back blows and 5 abdominal thrusts until the object comes out or the child
            becomes unresponsive. If you cannot reach around the abdomen, use chest thrusts instead.
          </p>
        ) : null}
        <aside className="video-callout" aria-labelledby="official-videos-heading">
          <h3 id="official-videos-heading">Watch official video demonstrations</h3>
          <ul>
            {officialVideos.map((video) => (
              <li key={video.href}>
                <a href={video.href} target="_blank" rel="noopener noreferrer">
                  {video.label}
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </section>

      <section className="section" aria-labelledby="steps-heading">
        <div className="section-head">
          <h2 id="steps-heading">Step-by-step · {ageLabel}</h2>
          <p>Read the full sequence here, or step through it one action at a time.</p>
        </div>
        <div className="inline-actions" style={{ marginBottom: 14 }}>
          <button type="button" className="btn" onClick={() => setWalkthrough(true)}>
            Start quick walkthrough
          </button>
        </div>
        <ol className="steps">
          {steps.map((step, index) => (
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

      <section className="section" aria-labelledby="dont-heading">
        <div className="section-head">
          <h2 id="dont-heading">What not to do</h2>
        </div>
        <ul className="dont-list">
          {chokingDonts.map((item) => (
            <li key={item.title}>
              <strong>{item.title}.</strong> {item.detail}
            </li>
          ))}
        </ul>
      </section>

      <section className="section" id="prevention" aria-labelledby="prevent-heading">
        <div className="section-head">
          <h2 id="prevent-heading">Prevention</h2>
          <p>Most choking episodes involve food or small household objects.</p>
        </div>
        <SafeFoodPrep />
        <p className="source-note">
          Quarter round foods lengthwise, cut hot dogs into strips rather than coins, soften hard
          foods, and use a toilet-paper roll to check toy size.
        </p>
        <div className="two-col" style={{ marginTop: 14 }}>
          <article className="panel">
            <h3>Food hazards and safer serving</h3>
            <ul className="bullet-list">
              {chokingPrevention.foods.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article className="panel">
            <h3>Feeding posture and supervision</h3>
            <ul className="bullet-list">
              {chokingPrevention.habits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
        <article className="panel" style={{ marginTop: 14 }}>
          <h3>Objects and the toilet-paper-roll check</h3>
          <ul className="bullet-list">
            {chokingPrevention.objects.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>

      <p className="source-note">
        These steps follow widely taught AHA, Red Cross, and AAP pediatric first-aid guidance.
        Hands-on practice in a certified class is the safest way to learn.
      </p>

        <GuideNextSteps onTabChange={setTab} />
      </div>

      <div
        className="prep-tab-panel"
        role="tabpanel"
        id="prep-panel-practice"
        aria-labelledby="prep-tab-practice"
        hidden={tab !== 'practice'}
      >
        <PracticeChecklist key={age} items={practiceItems} ageToggle={ageToggle} />
      </div>

      <div
        className="prep-tab-panel"
        role="tabpanel"
        id="prep-panel-quiz"
        aria-labelledby="prep-tab-quiz"
        hidden={tab !== 'quiz'}
      >
        <QuizCard questions={quizzes.choking} />
      </div>

      {walkthrough ? (
        <Walkthrough
          title={`${ageLabel} severe choking steps`}
          steps={steps}
          onClose={() => setWalkthrough(false)}
        />
      ) : null}
    </>
  )
}
