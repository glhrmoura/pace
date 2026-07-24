import { Pause, Play } from 'lucide-react'
import Button from '../../../components/Button'
import { TimeUtil } from '../../../../shared/utils/time'

type CountdownProps = {
  time?: number
  playing: boolean
  onPlay?: () => void
  onPause?: () => void
  onCancel?: () => void
}

const Countdown = ({
  time = 0,
  playing,
  onPlay = () => {},
  onPause = () => {},
  onCancel = () => {},
}: CountdownProps) => {
  return (
    <div className="flex flex-col">
      <div className="flex flex-1 items-center justify-center rounded-lg bg-grey-light p-3 text-4xl select-none">
        {TimeUtil.toHHMMSS(time)}
      </div>
      <div className="mt-7 flex gap-4">
        <Button upper variant="outline" block onClick={onCancel}>
          Cancel
        </Button>
        <Button
          block
          upper
          variant="primary"
          onClick={playing ? onPause : onPlay}
          icon={
            playing ? (
              <Pause size={10} fill="currentColor" />
            ) : (
              <Play size={10} fill="currentColor" />
            )
          }
        >
          {playing ? 'Pause' : 'Resume'}
        </Button>
      </div>
    </div>
  )
}

export default Countdown
