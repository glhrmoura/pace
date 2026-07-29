import { ChevronDown, ChevronUp, Play } from 'lucide-react'
import Button from '@/popup/components/Button'
import { useSettings } from '@/shared/contexts/settings'
import type { PomodoroSettings } from '@/shared/types/pomodoro'

type SetupProps = {
  settings: PomodoroSettings
  onChange: (settings: PomodoroSettings) => void
  onStart: () => void
}

type FieldProps = {
  label: string
  value: number
  min?: number
  max?: number
  onChange: (value: number) => void
}

const Field = ({
  label,
  value,
  min = 1,
  max = 90,
  onChange,
}: FieldProps) => {
  const clamp = (next: number) => Math.min(Math.max(next, min), max)

  const parse = (raw: string) => {
    const cleaned = raw.replace(/^0(\d+)/g, '$1').replace(/[^0-9]/g, '')
    return clamp(Number(cleaned || 0) || min)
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

const Setup = ({ settings, onChange, onStart }: SetupProps) => {
  const { t } = useSettings()

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2">
        <Field
          label={t('pomodoro.focus')}
          value={settings.focusMinutes}
          max={90}
          onChange={(focusMinutes) => onChange({ ...settings, focusMinutes })}
        />
        <Field
          label={t('pomodoro.short')}
          value={settings.shortBreakMinutes}
          max={30}
          onChange={(shortBreakMinutes) =>
            onChange({ ...settings, shortBreakMinutes })
          }
        />
        <Field
          label={t('pomodoro.long')}
          value={settings.longBreakMinutes}
          max={60}
          onChange={(longBreakMinutes) =>
            onChange({ ...settings, longBreakMinutes })
          }
        />
      </div>

      <div className="flex items-center justify-between rounded-2xl bg-grey-light px-4 py-3">
        <span className="text-xs font-semibold tracking-wide text-grey-muted uppercase">
          {t('pomodoro.rounds')}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label={t('pomodoro.rounds')}
            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border-none bg-white text-navy outline-none transition hover:text-orange"
            onClick={() =>
              onChange({
                ...settings,
                rounds: Math.max(1, settings.rounds - 1),
              })
            }
          >
            <ChevronDown size={16} strokeWidth={2.25} />
          </button>
          <span className="w-6 text-center font-sans text-lg font-semibold tabular-nums text-navy">
            {settings.rounds}
          </span>
          <button
            type="button"
            aria-label={t('pomodoro.rounds')}
            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border-none bg-white text-navy outline-none transition hover:text-orange"
            onClick={() =>
              onChange({
                ...settings,
                rounds: Math.min(12, settings.rounds + 1),
              })
            }
          >
            <ChevronUp size={16} strokeWidth={2.25} />
          </button>
        </div>
      </div>

      <Button variant="primary" block onClick={onStart}>
        <Play size={16} strokeWidth={2.25} />
        {t('pomodoro.start')}
      </Button>
    </div>
  )
}

export default Setup
