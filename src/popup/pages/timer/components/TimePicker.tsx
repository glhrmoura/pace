import { useState } from 'react'
import { ChevronDown, ChevronUp, Play } from 'lucide-react'
import Button from '@/popup/components/Button'
import { useSettings } from '@/shared/contexts/settings'

type TimePickerProps = {
  onStart?: (data: {
    hours: number
    minutes: number
    seconds: number
  }) => void
}

type FieldProps = {
  label: string
  value: number
  max?: number
  onChange: (value: number) => void
}

const Field = ({ label, value, max, onChange }: FieldProps) => {
  const clamp = (next: number) => {
    if (next < 0) return 0
    if (typeof max === 'number') return Math.min(next, max)
    return next
  }

  const parse = (raw: string) => {
    const cleaned = raw.replace(/^0(\d+)/g, '$1').replace(/[^0-9]/g, '')
    return clamp(Number(cleaned || 0))
  }

  return (
    <div className="flex flex-1 flex-col items-center gap-2 rounded-2xl bg-grey-light px-2 py-3">
      <button
        type="button"
        aria-label={`Increase ${label}`}
        className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border-none bg-white text-navy outline-none transition hover:text-orange"
        onClick={() => onChange(clamp(value + 1))}
      >
        <ChevronUp size={16} strokeWidth={2.25} />
      </button>
      <div className="flex w-full flex-col items-center">
        <input
          type="text"
          value={value}
          className="w-full border-none bg-transparent text-center font-sans text-[28px] leading-none font-semibold tabular-nums text-navy outline-none"
          onFocus={({ target }) => target.select()}
          onChange={({ target }) => onChange(parse(target.value))}
        />
        <span className="mt-1.5 text-[10px] font-semibold tracking-wide text-grey-muted uppercase">
          {label}
        </span>
      </div>
      <button
        type="button"
        aria-label={`Decrease ${label}`}
        className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border-none bg-white text-navy outline-none transition hover:text-orange"
        onClick={() => onChange(clamp(value - 1))}
      >
        <ChevronDown size={16} strokeWidth={2.25} />
      </button>
    </div>
  )
}

const TimePicker = ({ onStart = () => {} }: TimePickerProps) => {
  const { t } = useSettings()
  const [hours, setHours] = useState(0)
  const [minutes, setMinutes] = useState(0)
  const [seconds, setSeconds] = useState(0)

  const canStart = hours > 0 || minutes > 0 || seconds > 0

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2">
        <Field label={t('timer.hours')} value={hours} onChange={setHours} />
        <Field
          label={t('timer.minutes')}
          value={minutes}
          max={59}
          onChange={setMinutes}
        />
        <Field
          label={t('timer.seconds')}
          value={seconds}
          max={59}
          onChange={setSeconds}
        />
      </div>
      <Button
        variant="primary"
        block
        disabled={!canStart}
        onClick={() =>
          onStart({
            hours: Number(hours),
            minutes: Number(minutes),
            seconds: Number(seconds),
          })
        }
      >
        <Play size={16} strokeWidth={2.25} />
        {t('timer.start')}
      </Button>
    </div>
  )
}

export default TimePicker
