import type {
  PomodoroPhase,
  PomodoroSession,
  PomodoroSettings,
} from '@/shared/types/pomodoro'

export const phaseDurationMs = (
  phase: PomodoroPhase,
  settings: PomodoroSettings,
) => {
  if (phase === 'focus') return settings.focusMinutes * 60 * 1000
  if (phase === 'shortBreak') return settings.shortBreakMinutes * 60 * 1000
  return settings.longBreakMinutes * 60 * 1000
}

export const nextPhase = (
  session: PomodoroSession,
  settings: PomodoroSettings,
): { phase: PomodoroPhase; round: number } => {
  if (session.phase === 'focus') {
    if (session.round >= settings.rounds) {
      return { phase: 'longBreak', round: session.round }
    }
    return { phase: 'shortBreak', round: session.round }
  }

  if (session.phase === 'longBreak') {
    return { phase: 'focus', round: 1 }
  }

  return { phase: 'focus', round: session.round + 1 }
}

export const getRemainingMs = (
  session: PomodoroSession,
  now = Date.now(),
) => {
  if (session.pausedAt) {
    return Math.max(session.remaining || 0, 0)
  }

  const started = session.start || 0
  const createdAt = session.createdAt || now
  return Math.max(started - (now - createdAt), 0)
}
