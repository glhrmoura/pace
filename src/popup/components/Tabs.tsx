import { useState } from 'react'
import type { ReactNode } from 'react'

type TabsProps = {
  panels: ReactNode[]
  tabs: { icon: ReactNode; label: string }[]
}

const Tabs = ({ tabs, panels }: TabsProps) => {
  const [index, setIndex] = useState(0)

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-1 rounded-xl bg-grey-light p-1">
        {tabs.map((tab, itemIndex) => {
          const selected = index === itemIndex

          return (
            <button
              key={itemIndex}
              type="button"
              className={`inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-lg border-none text-xs font-semibold outline-none transition ${selected ? 'bg-white text-navy shadow-sm' : 'bg-transparent text-grey-muted hover:text-navy'}`}
              onClick={() => setIndex(itemIndex)}
            >
              {tab.icon}
              {tab.label}
            </button>
          )
        })}
      </div>
      {panels.map((panel, itemIndex) => {
        if (index !== itemIndex) return null

        return <div key={itemIndex}>{panel}</div>
      })}
    </div>
  )
}

export default Tabs
