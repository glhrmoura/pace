import Button from '../../components/Button'
import TimerItem from '../../components/TimerItem'
import { TimeUtil } from '../../../shared/utils/time'
import { useTimer } from '../../../shared/contexts/timer'
import Countdown from './components/Countdown'
import TimePicker from './components/TimePicker'

const TimerPage = () => {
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

  return (
    <div className="flex flex-col">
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
            <>
              <div className="mt-6">
                {list.map((item, index) => (
                  <TimerItem item={item} index={index} key={item.id} />
                ))}
              </div>
              <div className="mt-4 flex justify-between rounded bg-orange p-3">
                <span className="text-xs font-medium uppercase text-white">
                  Total
                </span>
                <span className="text-xs font-bold text-white">
                  {TimeUtil.toHHMMSS(
                    list.reduce(
                      (acc, item) =>
                        acc + (item.duration || item.start || 0) / 1000,
                      0,
                    ),
                  )}
                </span>
              </div>
              <div className="mt-6 flex justify-end">
                <Button dense upper variant="dark" onClick={resetList}>
                  Reset
                </Button>
              </div>
            </>
          )}
        </>
      )}
    </div>
  )
}

export default TimerPage
