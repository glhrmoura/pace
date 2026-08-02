import { genID } from '@/shared/utils/general'
import type {
  PomodoroPhase,
  PomodoroSession,
  PomodoroSettings,
} from '@/shared/types/pomodoro'

export const DEFAULT_POMODORO_SETTINGS: PomodoroSettings = {
  focusMinutes: 25,
  shortBreakMinutes: 5,
  longBreakMinutes: 15,
  rounds: 4,
  autoAdvance: true,
}

export class Pomodoro implements PomodoroSession {
  id: string
  phase: PomodoroPhase
  round: number
  duration: number
  start: number
  createdAt: number
  pausedAt: number
  remaining: number

  constructor({
    id = genID(),
    phase = 'focus',
    round = 1,
    duration = 0,
    start = duration,
    pausedAt = 0,
    remaining = 0,
    createdAt = Date.now(),
  }: PomodoroSession = {} as PomodoroSession) {
    this.id = id
    this.phase = phase
    this.round = round
    this.duration = duration || start
    this.start = start || duration
    this.pausedAt = pausedAt
    this.remaining = remaining
    this.createdAt = createdAt
  }
}
