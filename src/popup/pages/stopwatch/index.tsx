import { LoaderCircle, Pause, Play } from 'lucide-react'
import Button from '../../components/Button'
import StopwatchItem from '../../components/StopwatchItem'
import { TimeUtil } from '../../../shared/utils/time'
import { useStopwatch } from '../../../shared/contexts/stopwatch'

const StopwatchPage = () => {
  const {
    loading,
    stopwatch,
    stopwatchList,
    startStopwatch,
    finishStopwatch,
    resetStopwatchList,
    totalTime,
    time,
  } = useStopwatch()

  if (loading) {
    return (
      <div className="flex justify-center">
        <LoaderCircle
          size={40}
          strokeWidth={2.25}
          className="animate-spin text-orange"
        />
      </div>
    )
  }

  return (
    <div className="flex flex-col">
      <div className="relative flex flex-1 items-center bg-grey-light p-4">
        <button
          className="flex h-[60px] w-[60px] cursor-pointer items-center justify-center rounded-full border-none bg-orange text-white outline-none transition hover:bg-orange-soft"
          onClick={() => (stopwatch ? finishStopwatch() : startStopwatch())}
        >
          {stopwatch ? (
            <Pause size={20} fill="currentColor" />
          ) : (
            <Play size={20} fill="currentColor" />
          )}
        </button>
        <div className="relative flex flex-1 items-center justify-center select-none text-4xl">
          {TimeUtil.toHHMMSS(time)}
        </div>
      </div>
      {Boolean(stopwatchList.length) && (
        <>
          <div className="mt-6">
            {stopwatchList.map((item, index) => (
              <StopwatchItem item={item} index={index} key={item.id} />
            ))}
          </div>
          <div className="mt-4 flex justify-between rounded bg-orange p-3">
            <span className="text-xs font-medium uppercase text-white">
              Total
            </span>
            <span className="text-xs font-bold text-white">
              {TimeUtil.toHHMMSS(totalTime)}
            </span>
          </div>
          <div className="mt-6 flex justify-end">
            <Button dense upper variant="dark" onClick={resetStopwatchList}>
              Reset
            </Button>
          </div>
        </>
      )}
    </div>
  )
}

export default StopwatchPage
