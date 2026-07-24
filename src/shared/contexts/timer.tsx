import { createContext, useContext, useState, useEffect } from 'react'
import type { ReactNode } from 'react'
import { Timer } from '../models/timer'
import { TimeUtil } from '../utils/time'
import type { TimerProps } from '../types/timer'
import { useCounter } from '../hooks/counter'
import { TimerService } from '../services/timer'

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

  const { start, pause, play, time, finish, setTime } = useCounter({
    down: true,
  })

  const updateTimer = (nextTimer: TimerProps | null) => {
    setTimer(nextTimer)
    TimerService.setTimer(nextTimer)
  }

  const addTimerToList = async (item: TimerProps | null) => {
    if (!item) return
    setList((oldList) => [...oldList, item])
    await TimerService.addTimerToList(item)
  }

  const resetList = () => {
    setList([])
    TimerService.resetList()
  }

  const cancelTimer = () => {
    finish()
    updateTimer(null)
  }

  const onEnd = async () => {
    await addTimerToList(timer)
    updateTimer(null)
  }

  const startTimer = (data: {
    hours: number
    minutes: number
    seconds: number
  }) => {
    const { hours, minutes, seconds } = data
    const nextTime = TimeUtil.toMillisecond(hours, minutes, seconds)

    if (nextTime <= 0) return

    start(nextTime)
    updateTimer(new Timer({ start: nextTime }))
  }

  const playTimer = () => {
    if (!timer) return

    const now = Date.now()
    const remaining = timer.remaining || 0

    play()
    updateTimer({
      ...timer,
      pausedAt: 0,
      remaining: 0,
      createdAt: now,
      start: remaining,
    })
  }

  const pauseTimer = () => {
    if (!timer) return

    const now = Date.now()
    const timeElapsed = now - (timer.createdAt || 0)
    const remaining = (timer.start || 0) - timeElapsed

    pause()
    updateTimer({
      ...timer,
      remaining,
      pausedAt: now,
    })
  }

  const loadTimer = async () => {
    const { list: storedList = [], current: storedTimer = null } =
      await TimerService.data()

    setList(storedList)

    if (!storedTimer) return

    const timeElapsed = storedTimer.pausedAt
      ? storedTimer.pausedAt - (storedTimer.createdAt || 0)
      : Date.now() - (storedTimer.createdAt || 0)

    const remaining = (storedTimer.start || 0) - timeElapsed

    if (remaining <= 0) {
      await addTimerToList(storedTimer)
      return updateTimer(null)
    }

    if (storedTimer.pausedAt) setTime(remaining)
    else start(remaining)

    updateTimer(storedTimer)
  }

  useEffect(() => {
    loadTimer()
  }, [])

  useEffect(() => {
    if (time > 0) return
    onEnd()
  }, [time])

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
