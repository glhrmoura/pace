import { useState } from 'react'
import type { ReactNode } from 'react'

type TabsProps = {
  panels: ReactNode[]
  tabs: { icon: ReactNode; label: string }[]
}

const Tabs = ({ tabs, panels }: TabsProps) => {
  const [index, setIndex] = useState(0)

  return (
    <div>
      <ul className="m-0 flex list-none justify-center p-0">
        {tabs.map((tab, itemIndex) => {
          const selected = index === itemIndex

          return (
            <li
              key={itemIndex}
              className={`flex flex-1 cursor-pointer items-center justify-center gap-1.5 border-b-2 px-3 py-3 text-xs outline-none ${selected ? 'border-navy' : 'border-transparent'}`}
              onClick={() => setIndex(itemIndex)}
            >
              {tab.icon} {tab.label}
            </li>
          )
        })}
      </ul>
      {panels.map((panel, itemIndex) => {
        const selected = index === itemIndex

        return (
          <div
            key={itemIndex}
            className={`overflow-hidden ${selected ? 'h-auto pt-7' : 'h-0'}`}
          >
            {panel}
          </div>
        )
      })}
    </div>
  )
}

export default Tabs
