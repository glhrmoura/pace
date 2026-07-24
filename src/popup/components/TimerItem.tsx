import { TimeUtil } from '../../shared/utils/time'
import type { TimerProps } from '../../shared/types/timer'

type TimerItemProps = {
  index?: number
  item: TimerProps
}

const TimerItem = ({ item, index = 0 }: TimerItemProps) => {
  return (
    <div className="flex justify-between border-b border-grey-border px-2 py-3">
      <span className="text-sm font-medium">Session {index + 1}</span>
      <span className="text-sm font-normal text-grey-muted">
        {TimeUtil.toHHMMSS((item.start || 0) / 1000)}
      </span>
    </div>
  )
}

export default TimerItem
