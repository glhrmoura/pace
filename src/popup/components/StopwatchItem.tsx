import { TimeUtil } from '../../shared/utils/time'
import type { StopwatchProps } from '../../shared/types/stopwatch'

type StopwatchItemProps = {
  index?: number
  item: StopwatchProps
}

const StopwatchItem = ({ item, index = 0 }: StopwatchItemProps) => {
  return (
    <div className="flex justify-between border-b border-grey-border px-2 py-3">
      <span className="text-sm font-medium">Lap {index + 1}</span>
      <span className="text-sm font-normal text-grey-muted">
        {TimeUtil.toHHMMSS(item.endTime || 0)}
      </span>
    </div>
  )
}

export default StopwatchItem
