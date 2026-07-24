import { useRef, useState, useEffect, useCallback } from 'react'

interface UseCounterProps {
  down?: boolean
  initTime?: number
}

export const useCounter = ({
  initTime = 0,
  down = false,
}: UseCounterProps = {}) => {
  const interval = useRef<ReturnType<typeof setInterval> | null>(null)
  const [time, setTimeState] = useState(initTime / 1000)

  const setTime = useCallback((newTime: number) => {
    setTimeState(newTime / 1000)
  }, [])

  const clear = useCallback(() => {
    if (!interval.current) return
    clearInterval(interval.current)
    interval.current = null
  }, [])

  const exec = useCallback(() => {
    setTimeState((crrTime) => {
      const delta = down ? -1 : 1
      const value = Math.max(crrTime + delta, 0)

      if (value <= 0 && interval.current) {
        clearInterval(interval.current)
        interval.current = null
      }

      return value
    })
  }, [down])

  const play = useCallback(() => {
    if (interval.current) return
    interval.current = setInterval(exec, 1000)
  }, [exec])

  const start = useCallback(
    (nextTime = 0) => {
      clear()
      setTime(nextTime)
      interval.current = setInterval(exec, 1000)
    },
    [clear, setTime, exec],
  )

  const pause = useCallback(() => {
    clear()
  }, [clear])

  const finish = useCallback(() => {
    clear()
    setTime(0)
  }, [clear, setTime])

  useEffect(() => {
    return () => {
      clear()
    }
  }, [clear])

  return {
    start,
    pause,
    finish,
    play,
    time,
    setTime,
  }
}
