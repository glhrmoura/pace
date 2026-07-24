import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from 'react'
import type { ReactNode } from 'react'
import { useCounter } from '@/shared/hooks/counter'
import { Stopwatch } from '@/shared/models/stopwatch'
import type { StopwatchProps } from '@/shared/types/stopwatch'
import { StopwatchService } from '@/shared/services/stopwatch'

interface StopwatchContextProps {
  stopwatch: StopwatchProps | null
  stopwatchList: StopwatchProps[]
  startStopwatch: (
    time?: number,
    mustCreateStopwatch?: boolean,
  ) => Promise<void>
  finishStopwatch: () => Promise<void>
  resetStopwatchList: () => void
  totalTime: number
  time: number
}

const StopwatchContext = createContext<StopwatchContextProps | undefined>(
  undefined,
)

export const StopwatchProvider = ({ children }: { children: ReactNode }) => {
  const { start, finish, time } = useCounter()

  const [stopwatch, setStopwatch] = useState<StopwatchProps | null>(null)
  const [stopwatchList, setStopwatchList] = useState<StopwatchProps[]>([])

  const startStopwatch = useCallback(
    async (nextTime = 0, mustCreateStopwatch = true) => {
      start(nextTime)

      if (mustCreateStopwatch) {
        const newStopwatch = new Stopwatch()
        setStopwatch(newStopwatch)
        StopwatchService.setCurrent(newStopwatch)
      }

      chrome.action.setBadgeText({ text: 'ON' })
    },
    [start],
  )

  const finishStopwatch = useCallback(async () => {
    if (!stopwatch) return

    const newStopwatch = new Stopwatch({
      ...stopwatch,
      endTime: time,
    })

    await StopwatchService.setCurrent(null)
    await StopwatchService.addListItem(newStopwatch)

    finish()
    setStopwatch(null)
    setStopwatchList((list) => [...list, newStopwatch])
    chrome.action.setBadgeBackgroundColor({ color: '#051A2A' })
    chrome.action.setBadgeText({ text: '' })
  }, [stopwatch, time, finish])

  const resetStopwatchList = useCallback(() => {
    setStopwatchList([])
    StopwatchService.resetList()
  }, [])

  useEffect(() => {
    let cancelled = false

    const loadStopwatch = async () => {
      const { list = [], current = null } = await StopwatchService.data()
      if (cancelled) return

      setStopwatchList(list)
      setStopwatch(current)

      if (current) {
        start(Date.now() - (current.createdAt || 0))
        chrome.action.setBadgeText({ text: 'ON' })
      }
    }

    void loadStopwatch()

    return () => {
      cancelled = true
    }
  }, [start])

  const totalTime = useMemo(
    () =>
      stopwatchList.reduce((acc, { endTime = 0 }) => acc + endTime, 0),
    [stopwatchList],
  )

  return (
    <StopwatchContext.Provider
      value={{
        time,
        totalTime,
        stopwatch,
        stopwatchList,
        startStopwatch,
        finishStopwatch,
        resetStopwatchList,
      }}
    >
      {children}
    </StopwatchContext.Provider>
  )
}

export const useStopwatch = () => {
  const context = useContext(StopwatchContext)
  if (!context) {
    throw new Error('useStopwatch must be used within StopwatchProvider')
  }
  return context
}
