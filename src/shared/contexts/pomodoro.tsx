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
import {
  DEFAULT_POMODORO_SETTINGS,
  Pomodoro,
} from '@/shared/models/pomodoro'
import { PomodoroService } from '@/shared/services/pomodoro'
import type {
  PomodoroPhase,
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

const phaseDurationMs = (
  phase: PomodoroPhase,
  settings: PomodoroSettings,
) => {
  if (phase === 'focus') return settings.focusMinutes * 60 * 1000
  if (phase === 'shortBreak') return settings.shortBreakMinutes * 60 * 1000
  return settings.longBreakMinutes * 60 * 1000
}

const nextPhase = (
  session: PomodoroSession,
  settings: PomodoroSettings,
): { phase: PomodoroPhase; round: number } => {
  if (session.phase === 'focus') {
    if (session.round >= settings.rounds) {
      return { phase: 'longBreak', round: session.round }
    }
    return { phase: 'shortBreak', round: session.round }
  }

  if (session.phase === 'longBreak') {
    return { phase: 'focus', round: 1 }
  }

  return { phase: 'focus', round: session.round + 1 }
}

export const PomodoroProvider = ({ children }: { children: ReactNode }) => {
  const [settings, setSettings] = useState<PomodoroSettings>(
    DEFAULT_POMODORO_SETTINGS,
  )
  const [session, setSession] = useState<PomodoroSession | null>(null)
  const sessionRef = useRef<PomodoroSession | null>(null)
  const settingsRef = useRef(settings)
  const completingRef = useRef(false)

  const { start, pause, time, finish, setTime } = useCounter({
    down: true,
  })

  const updateSession = useCallback((next: PomodoroSession | null) => {
    sessionRef.current = next
    setSession(next)
    void PomodoroService.setCurrent(next)
  }, [])

  const beginPhase = useCallback(
    (phase: PomodoroPhase, round: number, nextSettings: PomodoroSettings) => {
      const duration = phaseDurationMs(phase, nextSettings)
      if (duration <= 0) {
        completingRef.current = false
        return
      }

      start(duration)
      updateSession(
        new Pomodoro({
          phase,
          round,
          duration,
          start: duration,
        }),
      )
      chrome.action.setBadgeText({ text: 'ON' })
      completingRef.current = false
    },
    [start, updateSession],
  )

  const updateSettings = useCallback((next: PomodoroSettings) => {
    const normalized: PomodoroSettings = {
      focusMinutes: Math.max(1, Math.min(next.focusMinutes, 90)),
      shortBreakMinutes: Math.max(1, Math.min(next.shortBreakMinutes, 30)),
      longBreakMinutes: Math.max(1, Math.min(next.longBreakMinutes, 60)),
      rounds: Math.max(1, Math.min(next.rounds, 12)),
    }
    settingsRef.current = normalized
    setSettings(normalized)
    void PomodoroService.setSettings(normalized)
  }, [])

  const startPomodoro = useCallback(() => {
    completingRef.current = false
    beginPhase('focus', 1, settingsRef.current)
  }, [beginPhase])

  const playPomodoro = useCallback(() => {
    const current = sessionRef.current
    if (!current) return

    const remaining = current.remaining || 0
    if (remaining <= 0) return

    start(remaining)
    updateSession({
      ...current,
      pausedAt: 0,
      remaining: 0,
      createdAt: Date.now(),
      start: remaining,
    })
  }, [start, updateSession])

  const pausePomodoro = useCallback(() => {
    const current = sessionRef.current
    if (!current) return

    const now = Date.now()
    const timeElapsed = now - (current.createdAt || 0)
    const remaining = Math.max((current.start || 0) - timeElapsed, 0)

    pause()
    setTime(remaining)
    updateSession({
      ...current,
      remaining,
      pausedAt: now,
    })
  }, [pause, setTime, updateSession])

  const cancelPomodoro = useCallback(() => {
    completingRef.current = true
    finish()
    updateSession(null)
    chrome.action.setBadgeBackgroundColor({ color: '#051A2A' })
    chrome.action.setBadgeText({ text: '' })
    completingRef.current = false
  }, [finish, updateSession])

  const advancePhase = useCallback(() => {
    const current = sessionRef.current
    if (!current || completingRef.current) return

    completingRef.current = true
    const next = nextPhase(current, settingsRef.current)
    beginPhase(next.phase, next.round, settingsRef.current)
  }, [beginPhase])

  const skipPomodoro = useCallback(() => {
    advancePhase()
  }, [advancePhase])

  useEffect(() => {
    let cancelled = false

    const load = async () => {
      const { settings: storedSettings, current: storedSession } =
        await PomodoroService.data()

      if (cancelled) return

      settingsRef.current = storedSettings
      setSettings(storedSettings)

      if (!storedSession) return

      const timeElapsed = storedSession.pausedAt
        ? storedSession.pausedAt - (storedSession.createdAt || 0)
        : Date.now() - (storedSession.createdAt || 0)

      const remaining = (storedSession.start || 0) - timeElapsed

      if (remaining <= 0) {
        sessionRef.current = storedSession
        const next = nextPhase(storedSession, storedSettings)
        beginPhase(next.phase, next.round, storedSettings)
        return
      }

      sessionRef.current = storedSession
      setSession(storedSession)
      chrome.action.setBadgeText({ text: 'ON' })

      if (storedSession.pausedAt) {
        setTime(remaining)
      } else {
        start(remaining)
        updateSession({
          ...storedSession,
          start: remaining,
          createdAt: Date.now(),
          remaining: 0,
          pausedAt: 0,
        })
      }
    }

    void load()

    return () => {
      cancelled = true
    }
  }, [beginPhase, setTime, start, updateSession])

  useEffect(() => {
    if (time > 0 || !session || session.pausedAt || completingRef.current)
      return
    advancePhase()
  }, [time, session, advancePhase])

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
