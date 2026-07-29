import { useEffect, useState } from 'react'
import { useSettings } from '@/shared/contexts/settings'
import type {
  PomodoroSession,
  PomodoroSettings,
} from '@/shared/types/pomodoro'

type RingProps = {
  time: number
  session: PomodoroSession
  settings: PomodoroSettings
  playing: boolean
}

const formatClock = (seconds: number) => {
  const total = Math.max(0, Math.floor(seconds))
  const mins = Math.floor(total / 60)
  const secs = total % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

const pointOnCircle = (
  center: number,
  radius: number,
  progress: number,
) => {
  const angle = progress * Math.PI * 2
  return {
    x: center + radius * Math.sin(angle),
    y: center - radius * Math.cos(angle),
  }
}

const clamp01 = (value: number) => Math.min(Math.max(value, 0), 1)

const getPhaseRemainingMs = (
  session: PomodoroSession,
  now: number,
) => {
  if (session.pausedAt) {
    return Math.max(session.remaining || 0, 0)
  }

  const started = session.start || 0
  const createdAt = session.createdAt || now
  return Math.max(started - (now - createdAt), 0)
}

const getProgress = (
  session: PomodoroSession,
  settings: PomodoroSettings,
  now: number,
) => {
  const durationMs = Math.max(session.duration || 1, 1)
  const remainingMs = getPhaseRemainingMs(session, now)
  const periodElapsed = clamp01(1 - remainingMs / durationMs)

  const totalRounds = Math.max(settings.rounds, 1)
  const focusMs = Math.max(settings.focusMinutes, 1) * 60 * 1000
  const breakMs =
    (session.round >= totalRounds
      ? settings.longBreakMinutes
      : settings.shortBreakMinutes) *
    60 *
    1000
  const roundTotal = Math.max(focusMs + Math.max(breakMs, 1), 1)
  const phaseElapsedMs = Math.min(
    Math.max(durationMs - remainingMs, 0),
    durationMs,
  )

  const withinRound =
    session.phase === 'focus'
      ? phaseElapsedMs / roundTotal
      : Math.min((focusMs + phaseElapsedMs) / roundTotal, 1)

  const cycleProgress = clamp01(
    (session.round - 1 + withinRound) / totalRounds,
  )

  return { periodElapsed, cycleProgress }
}

const Ring = ({ time, session, settings, playing }: RingProps) => {
  const { t } = useSettings()
  const size = 236
  const center = size / 2
  const trackStroke = 24
  const outerStroke = 5
  const trackRadius = 86
  const outerRadius = 110
  const circumference = 2 * Math.PI * trackRadius
  const outerCircumference = 2 * Math.PI * outerRadius

  const [{ periodElapsed, cycleProgress }, setProgress] = useState(() =>
    getProgress(session, settings, Date.now()),
  )

  useEffect(() => {
    const sync = () => {
      setProgress(getProgress(session, settings, Date.now()))
    }

    sync()

    if (!playing) return

    let frame = 0
    const tick = () => {
      sync()
      frame = window.requestAnimationFrame(tick)
    }

    frame = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(frame)
    }
  }, [
    playing,
    session.phase,
    session.round,
    session.duration,
    session.start,
    session.createdAt,
    session.pausedAt,
    session.remaining,
    settings,
  ])

  const progressDash =
    periodElapsed >= 1
      ? circumference + 1
      : Math.max(periodElapsed * circumference, 0.01)
  const outerDash =
    cycleProgress >= 1
      ? outerCircumference + 1
      : Math.max(cycleProgress * outerCircumference, 0.01)
  const isFocus = session.phase === 'focus'
  const accent = isFocus ? '#f7552c' : '#0d2b40'
  const outerColor = isFocus ? '#ffc9a8' : '#c5d0d8'
  const markers = Array.from(
    { length: Math.max(settings.rounds, 1) },
    (_, i) => i + 1,
  )

  const phaseLabel =
    session.phase === 'focus'
      ? t('pomodoro.untilBreak')
      : session.phase === 'shortBreak'
        ? t('pomodoro.breakTime')
        : t('pomodoro.longBreakTime')

  return (
    <div className="relative mx-auto flex h-[236px] w-[236px] items-center justify-center">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="absolute inset-0"
        aria-hidden
      >
        <defs>
          <filter
            id="pomodoroBall"
            x="-50%"
            y="-50%"
            width="200%"
            height="200%"
          >
            <feDropShadow
              dx="0"
              dy="1"
              stdDeviation="1.5"
              floodColor="#051a2a"
              floodOpacity="0.2"
            />
          </filter>
        </defs>

        <circle
          cx={center}
          cy={center}
          r={outerRadius}
          fill="none"
          stroke={outerColor}
          strokeWidth={outerStroke}
          strokeLinecap="butt"
          strokeDasharray={`${outerDash} ${outerCircumference}`}
          transform={`rotate(-90 ${center} ${center})`}
        />

        <circle
          cx={center}
          cy={center}
          r={trackRadius}
          fill="none"
          stroke="#eef0f3"
          strokeWidth={trackStroke}
        />

        <circle
          cx={center}
          cy={center}
          r={trackRadius}
          fill="none"
          stroke={accent}
          strokeWidth={trackStroke}
          strokeLinecap="butt"
          strokeDasharray={`${progressDash} ${circumference}`}
          transform={`rotate(-90 ${center} ${center})`}
        />

        {markers.map((marker) => {
          const point = pointOnCircle(
            center,
            outerRadius,
            (marker - 1) / markers.length,
          )
          const reached = cycleProgress >= (marker - 1) / markers.length - 0.001

          return (
            <circle
              key={marker}
              cx={point.x}
              cy={point.y}
              r={3.5}
              fill={reached ? accent : outerColor}
            />
          )
        })}

        <g
          style={{
            transform: `rotate(${cycleProgress * 360}deg)`,
            transformOrigin: `${center}px ${center}px`,
          }}
        >
          <circle
            cx={center}
            cy={center - outerRadius}
            r={7}
            fill="#ffffff"
            stroke={accent}
            strokeWidth={2.5}
            filter="url(#pomodoroBall)"
          />
        </g>
      </svg>

      <div className="relative z-10 flex h-[148px] w-[148px] flex-col items-center justify-center rounded-full bg-white shadow-[0_8px_24px_rgba(5,26,42,0.08)]">
        <p className="m-0 font-sans text-[42px] leading-none font-semibold tracking-tight tabular-nums text-navy">
          {formatClock(time)}
        </p>
        <p className="m-0 mt-2 text-[12px] font-medium text-grey-muted">
          {playing ? phaseLabel : t('common.paused')}
        </p>
      </div>
    </div>
  )
}

export default Ring
