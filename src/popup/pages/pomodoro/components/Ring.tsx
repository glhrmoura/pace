import { useEffect, useRef } from 'react'
import type {
  PomodoroPhase,
  PomodoroSettings,
} from '@/shared/types/pomodoro'

type RingProps = {
  time: number
  duration: number
  phase: PomodoroPhase
  round: number
  settings: PomodoroSettings
  playing: boolean
}

const phaseCopy: Record<PomodoroPhase, string> = {
  focus: 'Until break',
  shortBreak: "It's break time!",
  longBreak: 'Long break time!',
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

const getCycleProgress = ({
  phase,
  round,
  rounds,
  time,
  duration,
  focusMinutes,
  shortBreakMinutes,
  longBreakMinutes,
}: {
  phase: PomodoroPhase
  round: number
  rounds: number
  time: number
  duration: number
  focusMinutes: number
  shortBreakMinutes: number
  longBreakMinutes: number
}) => {
  const totalRounds = Math.max(rounds, 1)
  const focusSec = Math.max(focusMinutes, 1) * 60
  const breakSec =
    (round >= totalRounds ? longBreakMinutes : shortBreakMinutes) * 60
  const roundTotal = Math.max(focusSec + Math.max(breakSec, 1), 1)
  const phaseElapsed = Math.min(Math.max(duration - time, 0), duration)

  const withinRound =
    phase === 'focus'
      ? phaseElapsed / roundTotal
      : Math.min((focusSec + phaseElapsed) / roundTotal, 1)

  return Math.min((round - 1 + withinRound) / totalRounds, 1)
}

const Ring = ({
  time,
  duration,
  phase,
  round,
  settings,
  playing,
}: RingProps) => {
  const size = 236
  const center = size / 2
  const trackStroke = 24
  const outerStroke = 5
  const trackRadius = 86
  const outerRadius = 110
  const circumference = 2 * Math.PI * trackRadius
  const outerCircumference = 2 * Math.PI * outerRadius
  const total = Math.max(duration, 1)
  const periodElapsed = Math.min(Math.max(1 - time / total, 0), 1)
  const cycleProgress = getCycleProgress({
    phase,
    round,
    rounds: settings.rounds,
    time,
    duration,
    focusMinutes: settings.focusMinutes,
    shortBreakMinutes: settings.shortBreakMinutes,
    longBreakMinutes: settings.longBreakMinutes,
  })
  const progressDash = Math.max(periodElapsed * circumference, 0.01)
  const outerDash = Math.max(cycleProgress * outerCircumference, 0.01)
  const isFocus = phase === 'focus'
  const accent = isFocus ? '#f7552c' : '#0d2b40'
  const outerColor = isFocus ? '#ffc9a8' : '#c5d0d8'
  const markers = Array.from(
    { length: Math.max(settings.rounds, 1) },
    (_, i) => i + 1,
  )

  const prevPeriodRef = useRef(periodElapsed)
  const prevCycleRef = useRef(cycleProgress)
  const shouldAnimatePeriod =
    playing && periodElapsed >= prevPeriodRef.current - 0.0001
  const shouldAnimateCycle =
    playing && cycleProgress >= prevCycleRef.current - 0.0001

  useEffect(() => {
    prevPeriodRef.current = periodElapsed
  }, [periodElapsed])

  useEffect(() => {
    prevCycleRef.current = cycleProgress
  }, [cycleProgress])

  const periodTransition = shouldAnimatePeriod
    ? 'stroke-dasharray 1s linear'
    : 'none'
  const cycleTransition = shouldAnimateCycle
    ? 'stroke-dasharray 1s linear'
    : 'none'
  const ballTransition = shouldAnimateCycle ? 'transform 1s linear' : 'none'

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
          style={{ transition: cycleTransition }}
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
          style={{ transition: periodTransition }}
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
            transition: ballTransition,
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
        <p className="m-0 font-mono text-[42px] leading-none font-semibold tracking-tight tabular-nums text-navy">
          {formatClock(time)}
        </p>
        <p className="m-0 mt-2 text-[12px] font-medium text-grey-muted">
          {playing ? phaseCopy[phase] : 'Paused'}
        </p>
      </div>
    </div>
  )
}

export default Ring
