import { formatDate } from "./formatDate"
import { moonPhase } from "./moonPhase"

export function App() {
  const now = new Date()
  return (
    <main>
      <h1>Moonclock</h1>
      <p>{formatDate(now)}</p>
      <p>Moon: {moonPhase(now)}</p>
    </main>
  )
}
