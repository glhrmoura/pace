import { Pause, Play, RotateCcw, Sigma } from 'lucide-react'
import Button from '@/popup/components/Button'
import StopwatchItem from '@/popup/components/StopwatchItem'
import { useSettings } from '@/shared/contexts/settings'
import { TimeUtil } from '@/shared/utils/time'
import { useStopwatch } from '@/shared/contexts/stopwatch'

const StopwatchPage = () => {
  const { t } = useSettings()
  const {
    stopwatch,
    stopwatchList,
    startStopwatch,
    finishStopwatch,
    resetStopwatchList,
    totalTime,
    time,
  } = useStopwatch()

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4 rounded-2xl bg-grey-light p-4">
        <button
          type="button"
          aria-label={
            stopwatch ? t('stopwatch.stopLap') : t('stopwatch.start')
          }
          className="flex h-14 w-14 shrink-0 cursor-pointer items-center justify-center rounded-full border-none bg-orange text-white outline-none transition hover:bg-orange-soft"
          onClick={() => (stopwatch ? finishStopwatch() : startStopwatch())}
        >
          {stopwatch ? (
            <Pause size={22} strokeWidth={2.25} />
          ) : (
            <Play size={22} strokeWidth={2.25} className="ml-0.5" />
          )}
        </button>
        <div className="min-w-0 flex-1">
          <p className="m-0 text-[11px] font-medium tracking-wide text-grey-muted uppercase">
            {t('stopwatch.elapsed')}
          </p>
          <p className="m-0 font-sans text-[34px] leading-none font-semibold tracking-tight tabular-nums text-navy">
            {TimeUtil.toHHMMSS(time)}
          </p>
        </div>
      </div>

      {Boolean(stopwatchList.length) && (
        <div className="flex flex-col gap-3">
          <div className="flex max-h-40 flex-col gap-2 overflow-y-auto">
            {stopwatchList.map((item, index) => (
              <StopwatchItem item={item} index={index} key={item.id} />
            ))}
          </div>

          <div className="flex items-center justify-between rounded-xl bg-orange px-3.5 py-3 text-white">
            <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wide uppercase">
              <Sigma size={14} strokeWidth={2.25} />
              {t('common.total')}
            </div>
            <span className="font-sans text-sm font-bold tabular-nums">
              {TimeUtil.toHHMMSS(totalTime)}
            </span>
          </div>

          <div className="flex justify-end">
            <Button dense variant="dark" onClick={resetStopwatchList}>
              <RotateCcw size={14} strokeWidth={2.25} />
              {t('common.reset')}
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

export default StopwatchPage
