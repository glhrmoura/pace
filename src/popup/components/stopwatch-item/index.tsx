import { TimeUtil } from '../../../shared/utils/time'
import type { StopwatchProps } from '../../../shared/types/stopwatch'
import { Container, Title, Time } from './styles'

interface StopwatchItemProps {
  index?: number
  item: StopwatchProps
}

export const StopwatchItem = ({ item, index = 0 }: StopwatchItemProps) => {
  return (
    <Container>
      <Title>Lap {index + 1}</Title>
      <Time>{TimeUtil.toHHMMSS(item.endTime || 0)}</Time>
    </Container>
  )
}
