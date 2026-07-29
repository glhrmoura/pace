import Setup from '@/popup/pages/pomodoro/components/Setup'
import Session from '@/popup/pages/pomodoro/components/Session'
import { usePomodoro } from '@/shared/contexts/pomodoro'

const PomodoroPage = () => {
  const {
    settings,
    session,
    time,
    updateSettings,
    startPomodoro,
    playPomodoro,
    pausePomodoro,
    cancelPomodoro,
    skipPomodoro,
  } = usePomodoro()

  if (session) {
    return (
      <Session
        time={time}
        session={session}
        settings={settings}
        playing={!session.pausedAt}
        onPlay={playPomodoro}
        onPause={pausePomodoro}
        onCancel={cancelPomodoro}
        onSkip={skipPomodoro}
      />
    )
  }

  return (
    <Setup
      settings={settings}
      onChange={updateSettings}
      onStart={startPomodoro}
    />
  )
}

export default PomodoroPage
