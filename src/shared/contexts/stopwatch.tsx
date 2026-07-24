import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from 'react'
import type { ReactNode } from 'react'
import { useCounter } from '../hooks/counter'
import { Stopwatch } from '../models/stopwatch'
import type { StopwatchProps } from '../types/stopwatch'
import { StopwatchService } from '../services/stopwatch'

interface StopwatchContextProps {
  loading: boolean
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

  const [loading, setLoading] = useState(true)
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

  const loadStopwatch = useCallback(async () => {
    setLoading(true)

    const { list = [], current = null } = await StopwatchService.data()
    setStopwatchList(list)
    setStopwatch(current)

    if (current) {
      startStopwatch(Date.now() - (current.createdAt || 0), false)
    }

    setTimeout(() => setLoading(false), 500)
  }, [startStopwatch])

  const totalTime = useMemo(
    () =>
      stopwatchList.reduce((acc, { endTime = 0 }) => acc + endTime, 0),
    [stopwatchList],
  )

  useEffect(() => {
    loadStopwatch()
  }, [])

  return (
    <StopwatchContext.Provider
      value={{
        loading,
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
