import { Flag } from 'lucide-react'
import { useSettings } from '@/shared/contexts/settings'
import { TimeUtil } from '@/shared/utils/time'
import type { StopwatchProps } from '@/shared/types/stopwatch'

type StopwatchItemProps = {
  index?: number
  item: StopwatchProps
}

const StopwatchItem = ({ item, index = 0 }: StopwatchItemProps) => {
  const { t } = useSettings()

  return (
    <div className="flex items-center justify-between gap-3 rounded-xl bg-grey-light px-3 py-2.5">
      <div className="flex items-center gap-2 text-sm font-medium text-navy">
        <Flag size={14} strokeWidth={2.25} className="text-orange" />
        {t('stopwatch.lap')} {index + 1}
      </div>
      <span className="font-sans text-sm font-semibold tabular-nums text-grey-muted">
        {TimeUtil.toHHMMSS(item.endTime || 0)}
      </span>
    </div>
  )
}

export default StopwatchItem
