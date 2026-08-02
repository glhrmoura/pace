export type PomodoroPhase = 'focus' | 'shortBreak' | 'longBreak'

export interface PomodoroSettings {
  focusMinutes: number
  shortBreakMinutes: number
  longBreakMinutes: number
  rounds: number
  autoAdvance: boolean
}

export interface PomodoroSession {
  id?: string
  phase: PomodoroPhase
  round: number
  duration?: number
  start?: number
  createdAt?: number
  pausedAt?: number
  remaining?: number
}
