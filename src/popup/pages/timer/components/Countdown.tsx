import { Pause, Play, X } from 'lucide-react'
import Button from '@/popup/components/Button'
import { useSettings } from '@/shared/contexts/settings'
import { TimeUtil } from '@/shared/utils/time'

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
  const { t } = useSettings()

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-2xl bg-grey-light px-4 py-8 text-center">
        <p className="m-0 text-[11px] font-medium tracking-wide text-grey-muted uppercase">
          {playing ? t('common.running') : t('common.paused')}
        </p>
        <p className="m-0 mt-2 font-sans text-[40px] leading-none font-semibold tracking-tight tabular-nums text-navy">
          {TimeUtil.toHHMMSS(time)}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <Button variant="outline" block onClick={onCancel}>
          <X size={16} strokeWidth={2.25} />
          {t('common.cancel')}
        </Button>
        <Button variant="primary" block onClick={playing ? onPause : onPlay}>
          {playing ? (
            <Pause size={16} strokeWidth={2.25} />
          ) : (
            <Play size={16} strokeWidth={2.25} />
          )}
          {playing ? t('common.pause') : t('common.resume')}
        </Button>
      </div>
    </div>
  )
}

export default Countdown
