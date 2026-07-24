import { genID } from '@/shared/utils/general'
import type { TimerProps } from '@/shared/types/timer'

export class Timer implements TimerProps {
  id: string
  duration: number
  start: number
  createdAt: number
  pausedAt: number
  remaining: number

  constructor({
    id = genID(),
    duration = 0,
    start = duration,
    pausedAt = 0,
    remaining = 0,
    createdAt = Date.now(),
  }: TimerProps = {} as TimerProps) {
    this.id = id
    this.duration = duration || start
    this.start = start || duration
    this.pausedAt = pausedAt
    this.remaining = remaining
    this.createdAt = createdAt
  }
}
