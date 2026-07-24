import { Timer, Watch } from 'lucide-react'
import Tabs from '@/popup/components/Tabs'
import TimerPage from '@/popup/pages/timer'
import Header from '@/popup/components/Header'
import StopwatchPage from '@/popup/pages/stopwatch'
import { TimerProvider } from '@/shared/contexts/timer'
import { withProvider } from '@/shared/hocs/with-provider'
import { StopwatchProvider } from '@/shared/contexts/stopwatch'

const Component = () => {
  return (
    <div className="w-[360px] overflow-hidden bg-white text-navy">
      <Header />
      <main className="p-4">
        <Tabs
          panels={[<StopwatchPage />, <TimerPage />]}
          tabs={[
            {
              icon: <Watch size={15} strokeWidth={2.25} />,
              label: 'Stopwatch',
            },
            {
              icon: <Timer size={15} strokeWidth={2.25} />,
              label: 'Timer',
            },
          ]}
        />
      </main>
    </div>
  )
}

const App = withProvider(Component, [StopwatchProvider, TimerProvider])

export default App
