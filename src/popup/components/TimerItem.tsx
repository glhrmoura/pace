import { Hourglass } from 'lucide-react'
import { useSettings } from '@/shared/contexts/settings'
import { TimeUtil } from '@/shared/utils/time'
import type { TimerProps } from '@/shared/types/timer'

type TimerItemProps = {
  index?: number
  item: TimerProps
}

const TimerItem = ({ item, index = 0 }: TimerItemProps) => {
  const { t } = useSettings()
  const duration = item.duration || item.start || 0

  return (
    <div className="flex items-center justify-between gap-3 rounded-xl bg-grey-light px-3 py-2.5">
      <div className="flex items-center gap-2 text-sm font-medium text-navy">
        <Hourglass size={14} strokeWidth={2.25} className="text-orange" />
        {t('timer.session')} {index + 1}
      </div>
      <span className="font-sans text-sm font-semibold tabular-nums text-grey-muted">
        {TimeUtil.toHHMMSS(duration / 1000)}
      </span>
    </div>
  )
}

export default TimerItem
