import { TimerProps } from '@/types/timer';

import { genID } from '@/utils/general';

export class Timer implements TimerProps {
  id: string;
  startTime: number;
  createdAt: number;
  played: number[];
  paused: number[];

  constructor({
    id = genID(),
    startTime = 0,
    played = [],
    paused = [],
    createdAt = Date.now(),
  }: TimerProps = {} as TimerProps) {
    this.id = id;
    this.played = played;
    this.paused = paused;
    this.startTime = startTime;
    this.createdAt = createdAt;
  }
}
