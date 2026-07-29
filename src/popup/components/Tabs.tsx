import { useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { getActiveTab, setActiveTab } from '@/shared/services/ui'

type TabItem = {
  id: string
  icon: ReactNode
  label: string
}

type TabsProps = {
  panels: ReactNode[]
  tabs: TabItem[]
}

const Tabs = ({ tabs, panels }: TabsProps) => {
  const defaultId = tabs[0]?.id ?? ''
  const [activeId, setActiveId] = useState<string | null>(null)
  const tabIds = useMemo(() => tabs.map((tab) => tab.id), [tabs])

  useEffect(() => {
    let cancelled = false

    const load = async () => {
      const storedId = await getActiveTab()
      if (cancelled) return

      const isValid = storedId !== null && tabIds.includes(storedId)
      setActiveId(isValid ? storedId : defaultId)
    }

    void load()

    return () => {
      cancelled = true
    }
  }, [defaultId, tabIds])

  useEffect(() => {
    if (!activeId) return

    const persist = () => {
      void setActiveTab(activeId)
    }

    persist()

    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') persist()
    }

    window.addEventListener('pagehide', persist)
    document.addEventListener('visibilitychange', onVisibilityChange)

    return () => {
      window.removeEventListener('pagehide', persist)
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
  }, [activeId])

  const selectTab = (id: string) => {
    setActiveId(id)
    void setActiveTab(id)
  }

  const tabGridStyle = {
    gridTemplateColumns: `repeat(${tabs.length || 1}, minmax(0, 1fr))`,
  }

  if (!activeId) {
    return (
      <div className="flex flex-col gap-4">
        <div
          className="grid h-10 gap-1 rounded-xl bg-grey-light p-1"
          style={tabGridStyle}
        />
      </div>
    )
  }

  const index = Math.max(
    tabs.findIndex((tab) => tab.id === activeId),
    0,
  )

  return (
    <div className="flex flex-col gap-4">
      <div
        className="grid gap-1 rounded-xl bg-grey-light p-1"
        style={tabGridStyle}
      >
        {tabs.map((tab) => {
          const selected = tab.id === activeId

          return (
            <button
              key={tab.id}
              type="button"
              className={`inline-flex h-10 cursor-pointer items-center justify-center gap-1 rounded-lg border-none px-1 text-[11px] font-semibold outline-none transition ${selected ? 'bg-white text-navy shadow-sm' : 'bg-transparent text-grey-muted hover:text-navy'}`}
              onClick={() => selectTab(tab.id)}
            >
              {tab.icon}
              {tab.label}
            </button>
          )
        })}
      </div>
      <div key={activeId}>{panels[index]}</div>
    </div>
  )
}

export default Tabs
