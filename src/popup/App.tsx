import { useMemo } from 'react'
import { Flame, Timer, Watch } from 'lucide-react'
import Tabs from '@/popup/components/Tabs'
import TimerPage from '@/popup/pages/timer'
import Header from '@/popup/components/Header'
import StopwatchPage from '@/popup/pages/stopwatch'
import PomodoroPage from '@/popup/pages/pomodoro'
import { TimerProvider } from '@/shared/contexts/timer'
import { withProvider } from '@/shared/hocs/with-provider'
import { StopwatchProvider } from '@/shared/contexts/stopwatch'
import { PomodoroProvider } from '@/shared/contexts/pomodoro'

const Component = () => {
  const tabs = useMemo(
    () => [
      {
        id: 'stopwatch',
        icon: <Watch size={15} strokeWidth={2.25} />,
        label: 'Stopwatch',
      },
      {
        id: 'timer',
        icon: <Timer size={15} strokeWidth={2.25} />,
        label: 'Timer',
      },
      {
        id: 'pomodoro',
        icon: <Flame size={15} strokeWidth={2.25} />,
        label: 'Pomodoro',
      },
    ],
    [],
  )

  const panels = useMemo(
    () => [
      <StopwatchPage key="stopwatch" />,
      <TimerPage key="timer" />,
      <PomodoroPage key="pomodoro" />,
    ],
    [],
  )

  return (
    <div className="w-[360px] overflow-hidden bg-white text-navy">
      <Header />
      <main className="p-4">
        <Tabs panels={panels} tabs={tabs} />
      </main>
    </div>
  )
}

const App = withProvider(Component, [
  StopwatchProvider,
  TimerProvider,
  PomodoroProvider,
])

export default App
