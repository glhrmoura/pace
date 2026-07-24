import { useState } from 'react'
import { Button } from '../../../../components/button'
import { Icon } from '../../../../components/assets/icon'
import {
  Container,
  Title,
  TimeFieldContainer,
  TimeLabel,
  TimeField,
  TimeFieldGroup,
  StartButtonLabel,
} from './styles'

interface TimePickerProps {
  onStart?: (data: {
    hours: number
    minutes: number
    seconds: number
  }) => void
}

export const TimePicker = ({ onStart = () => {} }: TimePickerProps) => {
  const [hours, setHours] = useState(0)
  const [minutes, setMinutes] = useState(0)
  const [seconds, setSeconds] = useState(0)

  const start = () => {
    onStart({
      hours: Number(hours),
      minutes: Number(minutes),
      seconds: Number(seconds),
    })
  }

  const max = (value: number, maxVal: number) => Math.min(Number(value), maxVal)
  const number = (value: string) =>
    Number(value.replace(/^0(\d+)/g, '$1').replace(/[^0-9]/g, ''))

  return (
    <Container>
      <Title>Time:</Title>
      <TimeFieldContainer>
        <TimeFieldGroup>
          <TimeLabel>Hours</TimeLabel>
          <TimeField
            type="text"
            value={hours}
            onFocus={({ target }) => target.select()}
            onChange={({ target }) => setHours(number(target.value))}
          />
        </TimeFieldGroup>
        <TimeFieldGroup>
          <TimeLabel>Minutes</TimeLabel>
          <TimeField
            type="text"
            value={minutes}
            onFocus={({ target }) => target.select()}
            onChange={({ target }) =>
              setMinutes(max(number(target.value), 59))
            }
          />
        </TimeFieldGroup>
        <TimeFieldGroup>
          <TimeLabel>Seconds</TimeLabel>
          <TimeField
            type="text"
            value={seconds}
            onFocus={({ target }) => target.select()}
            onChange={({ target }) =>
              setSeconds(max(number(target.value), 59))
            }
          />
        </TimeFieldGroup>
      </TimeFieldContainer>
      <Button variant="primary" onClick={start}>
        <Icon.Play width={12} />
        <StartButtonLabel>Start</StartButtonLabel>
      </Button>
    </Container>
  )
}
