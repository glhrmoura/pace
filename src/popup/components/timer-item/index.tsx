import { TimeUtil } from '../../../shared/utils/time'
import type { TimerProps } from '../../../shared/types/timer'
import { Container, Title, Time } from './styles'

interface TimerItemProps {
  index?: number
  item: TimerProps
}

export const TimerItem = ({ item, index = 0 }: TimerItemProps) => {
  return (
    <Container>
      <Title>Session {index + 1}</Title>
      <Time>{TimeUtil.toHHMMSS((item.start || 0) / 1000)}</Time>
    </Container>
  )
}
