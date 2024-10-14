import { genID } from '@/core/utils/general';
import { StopwatchProps } from '@/core/types/stopwatch';

export class Stopwatch implements StopwatchProps {
  id: string;
  endTime: number;
  createdAt: number;

  constructor({
    id = genID(),
    endTime = 0,
    createdAt = Date.now(),
  }: StopwatchProps = {} as StopwatchProps) {
    this.id = id;
    this.endTime = endTime;
    this.createdAt = createdAt;
  }
}
