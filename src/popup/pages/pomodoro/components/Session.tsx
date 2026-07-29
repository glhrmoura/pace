import { Pause, Play, SkipForward, X } from 'lucide-react'
import Button from '@/popup/components/Button'
import Ring from '@/popup/pages/pomodoro/components/Ring'
import type {
  PomodoroSession,
  PomodoroSettings,
} from '@/shared/types/pomodoro'

type SessionProps = {
  time?: number
  playing: boolean
  session: PomodoroSession
  settings: PomodoroSettings
  onPlay?: () => void
  onPause?: () => void
  onCancel?: () => void
  onSkip?: () => void
}

const Session = ({
  time = 0,
  playing,
  session,
  settings,
  onPlay = () => {},
  onPause = () => {},
  onCancel = () => {},
  onSkip = () => {},
}: SessionProps) => {
  return (
    <div className="flex flex-col gap-4">
      <Ring
        time={time}
        session={session}
        settings={settings}
        playing={playing}
      />

      <div className="grid grid-cols-2 gap-2">
        <Button variant="outline" block onClick={onCancel}>
          <X size={16} strokeWidth={2.25} />
          Cancel
        </Button>
        <Button variant="outline" block onClick={onSkip}>
          <SkipForward size={16} strokeWidth={2.25} />
          Skip
        </Button>
      </div>
      <Button variant="primary" block onClick={playing ? onPause : onPlay}>
        {playing ? (
          <Pause size={16} strokeWidth={2.25} />
        ) : (
          <Play size={16} strokeWidth={2.25} />
        )}
        {playing ? 'Pause' : 'Resume'}
      </Button>
    </div>
  )
}

export default Session
