import { useState } from 'react'
import { clients, metrics } from './clients'
import NavBar from './components/NavBar'
import ClientShowcase from './components/ClientShowcase'
import MetricsBar from './components/MetricsBar'

export default function App() {
  const [activeId, setActiveId] = useState(clients[0].id)
  const active = clients.find((c) => c.id === activeId)

  return (
    <div className="app">
      <NavBar clients={clients} activeId={activeId} onSelect={setActiveId} />

      <main className="app__main">
        {/* key forces a remount so the fade/slide transition replays per tab */}
        <ClientShowcase client={active} key={active.id} />
      </main>

      <MetricsBar metrics={metrics} />
    </div>
  )
}
