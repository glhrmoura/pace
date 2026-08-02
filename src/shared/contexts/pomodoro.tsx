import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
} from 'react'
import type { ReactNode } from 'react'
import { useCounter } from '@/shared/hooks/counter'
import { DEFAULT_POMODORO_SETTINGS } from '@/shared/models/pomodoro'
import { PomodoroService } from '@/shared/services/pomodoro'
import { PomodoroRuntime } from '@/shared/services/pomodoro.runtime'
import { getRemainingMs } from '@/shared/utils/pomodoro'
import type {
  PomodoroSession,
  PomodoroSettings,
} from '@/shared/types/pomodoro'

interface PomodoroContextProps {
  settings: PomodoroSettings
  session: PomodoroSession | null
  time: number
  updateSettings: (settings: PomodoroSettings) => void
  startPomodoro: () => void
  playPomodoro: () => void
  pausePomodoro: () => void
  cancelPomodoro: () => void
  skipPomodoro: () => void
}

const PomodoroContext = createContext<PomodoroContextProps | undefined>(
  undefined,
)

const sameSession = (
  left: PomodoroSession | null,
  right: PomodoroSession | null,
) => {
  if (left === right) return true
  if (!left || !right) return false

  return (
    left.id === right.id &&
    left.phase === right.phase &&
    left.round === right.round &&
    left.createdAt === right.createdAt &&
    left.pausedAt === right.pausedAt &&
    left.remaining === right.remaining &&
    left.start === right.start &&
    left.duration === right.duration
  )
}

export const PomodoroProvider = ({ children }: { children: ReactNode }) => {
  const [settings, setSettings] = useState<PomodoroSettings>(
    DEFAULT_POMODORO_SETTINGS,
  )
  const [session, setSession] = useState<PomodoroSession | null>(null)
  const sessionRef = useRef<PomodoroSession | null>(null)

  const { start, pause, time, finish, setTime } = useCounter({
    down: true,
  })

  const applySession = useCallback(
    (next: PomodoroSession | null) => {
      if (sameSession(sessionRef.current, next)) return

      sessionRef.current = next
      setSession(next)

      if (!next) {
        finish()
        return
      }

      const remaining = getRemainingMs(next)
      setTime(remaining)

      if (next.pausedAt) {
        pause()
        return
      }

      start(remaining)
    },
    [finish, pause, setTime, start],
  )

  const updateSettings = useCallback((next: PomodoroSettings) => {
    const normalized: PomodoroSettings = {
      focusMinutes: Math.max(1, Math.min(next.focusMinutes, 90)),
      shortBreakMinutes: Math.max(1, Math.min(next.shortBreakMinutes, 30)),
      longBreakMinutes: Math.max(1, Math.min(next.longBreakMinutes, 60)),
      rounds: Math.max(1, Math.min(next.rounds, 12)),
      autoAdvance: next.autoAdvance !== false,
    }
    setSettings(normalized)
    void PomodoroService.setSettings(normalized)
  }, [])

  const startPomodoro = useCallback(async () => {
    const next = await PomodoroRuntime.start()
    applySession(next)
  }, [applySession])

  const playPomodoro = useCallback(async () => {
    const next = await PomodoroRuntime.resume()
    applySession(next ?? null)
  }, [applySession])

  const pausePomodoro = useCallback(async () => {
    const next = await PomodoroRuntime.pause()
    applySession(next ?? null)
  }, [applySession])

  const cancelPomodoro = useCallback(async () => {
    await PomodoroRuntime.cancel()
    applySession(null)
  }, [applySession])

  const skipPomodoro = useCallback(async () => {
    const next = await PomodoroRuntime.skip()
    applySession(next)
  }, [applySession])

  useEffect(() => {
    let cancelled = false

    const load = async () => {
      const synced = await PomodoroRuntime.syncFromStorage()
      if (cancelled) return
      setSettings(synced.settings)
      applySession(synced.current)
    }

    void load()

    return () => {
      cancelled = true
    }
  }, [applySession])

  useEffect(() => {
    const onStorage = (
      changes: { [key: string]: chrome.storage.StorageChange },
      area: string,
    ) => {
      if (area !== 'local' || !changes.pomodoro) return

      const next = changes.pomodoro.newValue as
        | { settings?: PomodoroSettings; current?: PomodoroSession | null }
        | undefined

      if (next?.settings) {
        setSettings({ ...DEFAULT_POMODORO_SETTINGS, ...next.settings })
      }

      if (next && 'current' in next) {
        applySession(next.current ?? null)
      }
    }

    chrome.storage.onChanged.addListener(onStorage)
    return () => {
      chrome.storage.onChanged.removeListener(onStorage)
    }
  }, [applySession])

  useEffect(() => {
    if (time > 0 || !session || session.pausedAt) return

    void chrome.runtime
      .sendMessage({ type: 'pomodoro.completeIfDue' })
      .then((response) => {
        if (!response || !('session' in response)) return
        applySession(
          (response.session as PomodoroSession | null | undefined) ?? null,
        )
      })
      .catch(() => {})
  }, [time, session, applySession])

  return (
    <PomodoroContext.Provider
      value={{
        settings,
        session,
        time,
        updateSettings,
        startPomodoro,
        playPomodoro,
        pausePomodoro,
        cancelPomodoro,
        skipPomodoro,
      }}
    >
      {children}
    </PomodoroContext.Provider>
  )
}

export const usePomodoro = () => {
  const context = useContext(PomodoroContext)
  if (!context) {
    throw new Error('usePomodoro must be used within PomodoroProvider')
  }
  return context
}
