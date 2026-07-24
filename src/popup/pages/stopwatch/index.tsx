import { Button } from '../../components/button'
import { Icon } from '../../components/assets/icon'
import { StopwatchItem } from '../../components/stopwatch-item'
import { TimeUtil } from '../../../shared/utils/time'
import { useStopwatch } from '../../../shared/contexts/stopwatch'
import {
  Container,
  CounterContainer,
  TimeCount,
  ControlButton,
  ListContainer,
  ResetContainer,
  TimeCountContent,
  TimeTotalContainer,
  TimeTotalLabel,
  TimeTotalValue,
  LoadingContainer,
  LoadingSpinner,
} from './styles'

export const StopwatchPage = () => {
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
      <LoadingContainer>
        <LoadingSpinner />
      </LoadingContainer>
    )
  }

  return (
    <Container>
      <CounterContainer>
        <ControlButton
          onClick={() => (stopwatch ? finishStopwatch() : startStopwatch())}
        >
          {stopwatch ? <Icon.Pause width={20} /> : <Icon.Play width={20} />}
        </ControlButton>
        <TimeCount>
          <TimeCountContent>{TimeUtil.toHHMMSS(time)}</TimeCountContent>
        </TimeCount>
      </CounterContainer>
      {Boolean(stopwatchList.length) && (
        <>
          <ListContainer>
            {stopwatchList.map((item, index) => (
              <StopwatchItem item={item} index={index} key={item.id} />
            ))}
          </ListContainer>
          <TimeTotalContainer>
            <TimeTotalLabel>Total</TimeTotalLabel>
            <TimeTotalValue>{TimeUtil.toHHMMSS(totalTime)}</TimeTotalValue>
          </TimeTotalContainer>
          <ResetContainer>
            <Button dense upper variant="dark" onClick={resetStopwatchList}>
              Reset
            </Button>
          </ResetContainer>
        </>
      )}
    </Container>
  )
}
