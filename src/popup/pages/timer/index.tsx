import { Button } from '../../components/button'
import { TimerItem } from '../../components/timer-item'
import { TimeUtil } from '../../../shared/utils/time'
import { useTimer } from '../../../shared/contexts/timer'
import {
  Container,
  ListContainer,
  ResetContainer,
  TimeTotalContainer,
  TimeTotalLabel,
  TimeTotalValue,
} from './styles'
import { Countdown } from './components/countdown'
import { TimePicker } from './components/time-picker'

export const TimerPage = () => {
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
    <Container>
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
              <ListContainer>
                {list.map((item, index) => (
                  <TimerItem item={item} index={index} key={item.id} />
                ))}
              </ListContainer>
              <TimeTotalContainer>
                <TimeTotalLabel>Total</TimeTotalLabel>
                <TimeTotalValue>
                  {TimeUtil.toHHMMSS(
                    list.reduce(
                      (acc, { start = 0 }) => acc + start / 1000,
                      0,
                    ),
                  )}
                </TimeTotalValue>
              </TimeTotalContainer>
              <ResetContainer>
                <Button dense upper variant="dark" onClick={resetList}>
                  Reset
                </Button>
              </ResetContainer>
            </>
          )}
        </>
      )}
    </Container>
  )
}
