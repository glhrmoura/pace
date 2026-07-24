import { Timer, Watch } from 'lucide-react'
import Tabs from './components/Tabs'
import TimerPage from './pages/timer'
import Header from './components/Header'
import StopwatchPage from './pages/stopwatch'
import { TimerProvider } from '../shared/contexts/timer'
import { withProvider } from '../shared/hocs/with-provider'
import { StopwatchProvider } from '../shared/contexts/stopwatch'

const Component = () => {
  return (
    <div className="w-[360px] overflow-hidden bg-white text-navy">
      <Header />
      <div className="p-4">
        <Tabs
          panels={[<StopwatchPage />, <TimerPage />]}
          tabs={[
            {
              icon: <Watch size={16} strokeWidth={2} />,
              label: 'Stopwatch',
            },
            {
              icon: <Timer size={16} strokeWidth={2} />,
              label: 'Timer',
            },
          ]}
        />
      </div>
    </div>
  )
}

const App = withProvider(Component, [StopwatchProvider, TimerProvider])

export default App
