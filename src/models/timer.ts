import { TimerProps } from '@/types/timer';

import { genID } from '@/utils/general';

export class Timer implements TimerProps {
  id: string;
  start: number;
  createdAt: number;
  pausedAt: number;
  remaining: number;

  constructor({
    id = genID(),
    start = 0,
    pausedAt = 0,
    remaining = 0,
    createdAt = Date.now(),
  }: TimerProps = {} as TimerProps) {
    this.id = id;
    this.start = start;
    this.pausedAt = pausedAt;
    this.remaining = remaining;
    this.createdAt = createdAt;
  }
}
