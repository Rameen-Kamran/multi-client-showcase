import { useEffect, useRef, useState } from 'react'

// Top navigation: agency brand on the left, client tabs on the right.
// An animated underline slides beneath the active tab for a smooth transition.
export default function NavBar({ clients, activeId, onSelect }) {
  const listRef = useRef(null)
  const tabRefs = useRef({})
  const [indicator, setIndicator] = useState({ left: 0, width: 0 })

  useEffect(() => {
    const el = tabRefs.current[activeId]
    const list = listRef.current
    if (!el || !list) return
    const elRect = el.getBoundingClientRect()
    const listRect = list.getBoundingClientRect()
    setIndicator({ left: elRect.left - listRect.left, width: elRect.width })
  }, [activeId, clients])

  return (
    <header className="nav">
      <div className="nav__inner">
        <div className="nav__brand">
          <span className="nav__logo">◆</span>
          <span className="nav__brandtext">Studio&nbsp;Nova</span>
        </div>

        <nav className="nav__tabs" ref={listRef} aria-label="Client previews">
          {clients.map((c) => (
            <button
              key={c.id}
              ref={(node) => (tabRefs.current[c.id] = node)}
              className={`nav__tab ${activeId === c.id ? 'is-active' : ''}`}
              onClick={() => onSelect(c.id)}
              aria-pressed={activeId === c.id}
            >
              {c.name}
            </button>
          ))}
          <span
            className="nav__indicator"
            style={{ left: indicator.left, width: indicator.width }}
          />
        </nav>
      </div>
    </header>
  )
}
