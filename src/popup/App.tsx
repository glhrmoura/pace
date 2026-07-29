import { useMemo, useState } from 'react'
import { Flame, Timer, Watch } from 'lucide-react'
import Tabs from '@/popup/components/Tabs'
import TimerPage from '@/popup/pages/timer'
import Header from '@/popup/components/Header'
import StopwatchPage from '@/popup/pages/stopwatch'
import PomodoroPage from '@/popup/pages/pomodoro'
import SettingsPage from '@/popup/pages/settings'
import { TimerProvider } from '@/shared/contexts/timer'
import { withProvider } from '@/shared/hocs/with-provider'
import { StopwatchProvider } from '@/shared/contexts/stopwatch'
import { PomodoroProvider } from '@/shared/contexts/pomodoro'
import {
  SettingsProvider,
  useSettings,
} from '@/shared/contexts/settings'

const Component = () => {
  const { t } = useSettings()
  const [view, setView] = useState<'home' | 'settings'>('home')

  const tabs = useMemo(
    () => [
      {
        id: 'stopwatch',
        icon: <Watch size={15} strokeWidth={2.25} />,
        label: t('tabs.stopwatch'),
      },
      {
        id: 'pomodoro',
        icon: <Flame size={15} strokeWidth={2.25} />,
        label: t('tabs.pomodoro'),
      },
      {
        id: 'timer',
        icon: <Timer size={15} strokeWidth={2.25} />,
        label: t('tabs.timer'),
      },
    ],
    [t],
  )

  const panels = useMemo(
    () => [
      <StopwatchPage key="stopwatch" />,
      <PomodoroPage key="pomodoro" />,
      <TimerPage key="timer" />,
    ],
    [],
  )

  return (
    <div className="w-[360px] overflow-hidden bg-white text-navy">
      <Header
        view={view}
        onOpenSettings={() => setView('settings')}
        onBack={() => setView('home')}
      />
      <main className="p-4">
        <div className={view === 'home' ? undefined : 'hidden'}>
          <Tabs panels={panels} tabs={tabs} />
        </div>
        {view === 'settings' ? <SettingsPage /> : null}
      </main>
    </div>
  )
}

const App = withProvider(Component, [
  SettingsProvider,
  StopwatchProvider,
  TimerProvider,
  PomodoroProvider,
])

export default App
