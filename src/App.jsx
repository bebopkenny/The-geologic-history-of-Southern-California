import { useState } from 'react'
import Before from './sections/Before.jsx'
import Evidence from './sections/Evidence.jsx'
import Home from './sections/Home.jsx'
import IceAge from './sections/IceAge.jsx'
import Ranges from './sections/Ranges.jsx'
import Sources from './sections/Sources.jsx'
import Transform from './sections/Transform.jsx'

const year = new Date().getFullYear()

const tabs = [
  { id: 'home', label: 'Home', heading: 'From subduction zone to San Andreas Fault', Section: Home },
  { id: 'evidence', label: 'How We Know', Section: Evidence },
  { id: 'before', label: 'Before the San Andreas', Section: Before },
  { id: 'transform', label: 'Birth of the Transform Boundary', Section: Transform },
  { id: 'ranges', label: 'Building the Ranges and the LA Basin', Section: Ranges },
  { id: 'ice-age', label: 'Ice Age to Today', Section: IceAge },
  { id: 'sources', label: 'Sources', Section: Sources },
]

function App() {
  const [active, setActive] = useState(0)

  function show(i) {
    setActive(i)
    document.getElementById(`tab-${tabs[i].id}`).focus({ preventScroll: true })
  }

  // jumping from the bottom of a long tab should start the next one at the top
  function open(i) {
    show(i)
    window.scrollTo(0, 0)
  }

  // arrow keys move between tabs, like a normal tab widget
  function onKeyDown(e) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!step) return
    show((active + step + tabs.length) % tabs.length)
  }

  const tab = tabs[active]
  const next = tabs[active + 1]
  const { Section } = tab

  return (
    <>
      <header className="site-header">
        <h1>The Geologic History of Southern California</h1>
        <p className="subtitle">From ancient subduction to the San Andreas, about 200 million years ago to today</p>
      </header>

      <nav className="tabs" role="tablist" aria-label="Sections" onKeyDown={onKeyDown}>
        {tabs.map((t, i) => (
          <button
            key={t.id}
            id={`tab-${t.id}`}
            role="tab"
            aria-selected={i === active}
            aria-controls={`panel-${t.id}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
          >
            {t.label}
          </button>
        ))}
      </nav>

      <main id={`panel-${tab.id}`} role="tabpanel" aria-labelledby={`tab-${tab.id}`} className="panel">
        <h2>{tab.heading || tab.label}</h2>
        <Section open={(id) => open(tabs.findIndex((t) => t.id === id))} />

        {next && (
          <button className="next" onClick={() => open(active + 1)}>
            Next: {next.label}
          </button>
        )}
      </main>

      <footer className="site-footer">
        <p>The Geologic History of Southern California &copy; {year}</p>
        <p>
          Images from <a href="https://commons.wikimedia.org/">Wikimedia Commons</a>, USGS and NASA, credited under
          each figure.
        </p>
      </footer>
    </>
  )
}

export default App
