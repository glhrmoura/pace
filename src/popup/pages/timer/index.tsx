import { RotateCcw, Sigma } from 'lucide-react'
import Button from '@/popup/components/Button'
import TimerItem from '@/popup/components/TimerItem'
import { useSettings } from '@/shared/contexts/settings'
import { TimeUtil } from '@/shared/utils/time'
import { useTimer } from '@/shared/contexts/timer'
import Countdown from '@/popup/pages/timer/components/Countdown'
import TimePicker from '@/popup/pages/timer/components/TimePicker'

const TimerPage = () => {
  const { t } = useSettings()
  const {
    list,
    timer,
    time,
    startTimer,
    playTimer,
    pauseTimer,
    cancelTimer,
    resetList,
  } = useTimer()

  const totalSeconds = list.reduce(
    (acc, item) => acc + (item.duration || item.start || 0) / 1000,
    0,
  )

  return (
    <div className="flex flex-col gap-4">
      {timer ? (
        <Countdown
          time={time}
          onPlay={playTimer}
          onPause={pauseTimer}
          onCancel={cancelTimer}
          playing={!timer.pausedAt}
        />
      ) : (
        <>
          <TimePicker onStart={startTimer} />
          {Boolean(list.length) && (
            <div className="flex flex-col gap-3">
              <div className="flex max-h-40 flex-col gap-2 overflow-y-auto">
                {list.map((item, index) => (
                  <TimerItem item={item} index={index} key={item.id} />
                ))}
              </div>

              <div className="flex items-center justify-between rounded-xl bg-orange px-3.5 py-3 text-white">
                <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wide uppercase">
                  <Sigma size={14} strokeWidth={2.25} />
                  {t('common.total')}
                </div>
                <span className="font-sans text-sm font-bold tabular-nums">
                  {TimeUtil.toHHMMSS(totalSeconds)}
                </span>
              </div>

              <div className="flex justify-end">
                <Button dense variant="dark" onClick={resetList}>
                  <RotateCcw size={14} strokeWidth={2.25} />
                  {t('common.reset')}
                </Button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default TimerPage
