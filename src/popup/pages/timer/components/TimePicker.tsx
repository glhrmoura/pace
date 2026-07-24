import { useState } from 'react'
import { Play } from 'lucide-react'
import Button from '../../../components/Button'

type TimePickerProps = {
  onStart?: (data: {
    hours: number
    minutes: number
    seconds: number
  }) => void
}

const TimePicker = ({ onStart = () => {} }: TimePickerProps) => {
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
    <div className="flex flex-col">
      <h2 className="m-0 text-xs font-normal text-grey-muted">Time:</h2>
      <div className="mt-2 mb-4 flex items-center gap-2">
        <div className="relative flex h-[100px] flex-1 flex-col items-center rounded-md bg-grey-light p-4">
          <span className="mb-1.5 inline-block text-xs font-normal">Hours</span>
          <input
            type="text"
            value={hours}
            className="h-full w-full border-none bg-grey-light text-center text-[32px] outline-none"
            onFocus={({ target }) => target.select()}
            onChange={({ target }) => setHours(number(target.value))}
          />
        </div>
        <div className="relative flex h-[100px] flex-1 flex-col items-center rounded-md bg-grey-light p-4">
          <span className="mb-1.5 inline-block text-xs font-normal">
            Minutes
          </span>
          <input
            type="text"
            value={minutes}
            className="h-full w-full border-none bg-grey-light text-center text-[32px] outline-none"
            onFocus={({ target }) => target.select()}
            onChange={({ target }) =>
              setMinutes(max(number(target.value), 59))
            }
          />
        </div>
        <div className="relative flex h-[100px] flex-1 flex-col items-center rounded-md bg-grey-light p-4">
          <span className="mb-1.5 inline-block text-xs font-normal">
            Seconds
          </span>
          <input
            type="text"
            value={seconds}
            className="h-full w-full border-none bg-grey-light text-center text-[32px] outline-none"
            onFocus={({ target }) => target.select()}
            onChange={({ target }) =>
              setSeconds(max(number(target.value), 59))
            }
          />
        </div>
      </div>
      <Button variant="primary" onClick={start}>
        <Play size={12} fill="currentColor" />
        <span className="ml-3 text-xs uppercase text-white">Start</span>
      </Button>
    </div>
  )
}

export default TimePicker
