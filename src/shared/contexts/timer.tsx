import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
} from 'react'
import type { ReactNode } from 'react'
import { Timer } from '@/shared/models/timer'
import { TimeUtil } from '@/shared/utils/time'
import type { TimerProps } from '@/shared/types/timer'
import { useCounter } from '@/shared/hooks/counter'
import { TimerService } from '@/shared/services/timer'

interface TimerContextProps {
  list: TimerProps[]
  timer: TimerProps | null
  startTimer: (data: {
    hours: number
    minutes: number
    seconds: number
  }) => void
  playTimer: () => void
  pauseTimer: () => void
  cancelTimer: () => void
  resetList: () => void
  time: number
}

const TimerContext = createContext<TimerContextProps | undefined>(undefined)

export const TimerProvider = ({ children }: { children: ReactNode }) => {
  const [list, setList] = useState<TimerProps[]>([])
  const [timer, setTimer] = useState<TimerProps | null>(null)
  const timerRef = useRef<TimerProps | null>(null)
  const completingRef = useRef(false)

  const { start, pause, time, finish, setTime } = useCounter({
    down: true,
  })

  const updateTimer = useCallback((nextTimer: TimerProps | null) => {
    timerRef.current = nextTimer
    setTimer(nextTimer)
    void TimerService.setTimer(nextTimer)
  }, [])

  const addTimerToList = useCallback(async (item: TimerProps) => {
    setList((oldList) => [...oldList, item])
    await TimerService.addTimerToList(item)
  }, [])

  const resetList = useCallback(() => {
    setList([])
    void TimerService.resetList()
  }, [])

  const cancelTimer = useCallback(() => {
    completingRef.current = true
    finish()
    updateTimer(null)
    completingRef.current = false
  }, [finish, updateTimer])

  const completeTimer = useCallback(async () => {
    const current = timerRef.current
    if (!current || completingRef.current) return

    completingRef.current = true
    finish()
    await addTimerToList(current)
    updateTimer(null)
    completingRef.current = false
  }, [finish, addTimerToList, updateTimer])

  const startTimer = useCallback(
    (data: { hours: number; minutes: number; seconds: number }) => {
      const { hours, minutes, seconds } = data
      const nextTime = TimeUtil.toMillisecond(hours, minutes, seconds)

      if (nextTime <= 0) return

      completingRef.current = false
      start(nextTime)
      updateTimer(new Timer({ duration: nextTime, start: nextTime }))
    },
    [start, updateTimer],
  )

  const playTimer = useCallback(() => {
    const current = timerRef.current
    if (!current) return

    const remaining = current.remaining || 0
    if (remaining <= 0) return

    start(remaining)
    updateTimer({
      ...current,
      pausedAt: 0,
      remaining: 0,
      createdAt: Date.now(),
      start: remaining,
    })
  }, [start, updateTimer])

  const pauseTimer = useCallback(() => {
    const current = timerRef.current
    if (!current) return

    const now = Date.now()
    const timeElapsed = now - (current.createdAt || 0)
    const remaining = Math.max((current.start || 0) - timeElapsed, 0)

    pause()
    setTime(remaining)
    updateTimer({
      ...current,
      remaining,
      pausedAt: now,
    })
  }, [pause, setTime, updateTimer])

  useEffect(() => {
    let cancelled = false

    const loadTimer = async () => {
      const { list: storedList = [], current: storedTimer = null } =
        await TimerService.data()

      if (cancelled) return

      setList(storedList)

      if (!storedTimer) return

      const timeElapsed = storedTimer.pausedAt
        ? storedTimer.pausedAt - (storedTimer.createdAt || 0)
        : Date.now() - (storedTimer.createdAt || 0)

      const remaining = (storedTimer.start || 0) - timeElapsed

      if (remaining <= 0) {
        await addTimerToList(storedTimer)
        updateTimer(null)
        return
      }

      timerRef.current = storedTimer
      setTimer(storedTimer)

      if (storedTimer.pausedAt) {
        setTime(remaining)
      } else {
        start(remaining)
        updateTimer({
          ...storedTimer,
          start: remaining,
          createdAt: Date.now(),
          remaining: 0,
          pausedAt: 0,
        })
      }
    }

    void loadTimer()

    return () => {
      cancelled = true
    }
  }, [addTimerToList, setTime, start, updateTimer])

  useEffect(() => {
    if (time > 0 || !timer || timer.pausedAt || completingRef.current) return
    void completeTimer()
  }, [time, timer, completeTimer])

  return (
    <TimerContext.Provider
      value={{
        list,
        timer,
        startTimer,
        playTimer,
        pauseTimer,
        cancelTimer,
        resetList,
        time,
      }}
    >
      {children}
    </TimerContext.Provider>
  )
}

export const useTimer = () => {
  const context = useContext(TimerContext)
  if (!context) {
    throw new Error('useTimer must be used within TimerProvider')
  }
  return context
}
