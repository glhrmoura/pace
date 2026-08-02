import { Pomodoro } from '@/shared/models/pomodoro'
import { PomodoroAlarm } from '@/shared/services/pomodoro.alarm'
import { PomodoroNotification } from '@/shared/services/pomodoro.notification'
import { PomodoroService } from '@/shared/services/pomodoro'
import {
  getRemainingMs,
  nextPhase,
  phaseDurationMs,
} from '@/shared/utils/pomodoro'
import type { PomodoroSession } from '@/shared/types/pomodoro'

let phaseTransition: Promise<PomodoroSession | null> | null = null

const setActiveBadge = () => {
  chrome.action.setBadgeText({ text: 'ON' })
}

const clearBadge = () => {
  chrome.action.setBadgeBackgroundColor({ color: '#051A2A' })
  chrome.action.setBadgeText({ text: '' })
}

const beginPhase = async (
  phase: PomodoroSession['phase'],
  round: number,
) => {
  const { settings } = await PomodoroService.data()
  const duration = phaseDurationMs(phase, settings)
  if (duration <= 0) return null

  const session = new Pomodoro({
    phase,
    round,
    duration,
    start: duration,
  })

  await PomodoroService.setCurrent(session)
  await PomodoroAlarm.schedule(session)
  setActiveBadge()
  return session
}

const completeCurrentPhase = async ({
  forceAdvance = false,
}: { forceAdvance?: boolean } = {}) => {
  if (phaseTransition) return phaseTransition

  phaseTransition = (async () => {
    try {
      const { settings, current } = await PomodoroService.data()
      if (!current) return null
      if (current.pausedAt && !forceAdvance) return null

      const next = nextPhase(current, settings)
      const alreadyWaiting =
        Boolean(current.pausedAt) && (current.remaining || 0) <= 0

      if (!alreadyWaiting) {
        await PomodoroNotification.notifyPhaseComplete(
          current.phase,
          next?.phase ?? null,
        )
      }

      if (!next) {
        await PomodoroAlarm.clear()
        await PomodoroService.setCurrent(null)
        clearBadge()
        return null
      }

      if (!settings.autoAdvance && !forceAdvance) {
        await PomodoroAlarm.clear()
        const waiting: PomodoroSession = {
          ...current,
          remaining: 0,
          pausedAt: Date.now(),
          start: 0,
        }
        await PomodoroService.setCurrent(waiting)
        setActiveBadge()
        return waiting
      }

      return beginPhase(next.phase, next.round)
    } finally {
      phaseTransition = null
    }
  })()

  return phaseTransition
}

const completeIfDue = async () => {
  const { current } = await PomodoroService.data()
  if (!current || current.pausedAt) return null

  if (getRemainingMs(current) > 0) return null

  return completeCurrentPhase()
}

const start = async () => {
  await PomodoroAlarm.clear()
  return beginPhase('focus', 1)
}

const pause = async () => {
  const { current } = await PomodoroService.data()
  if (!current || current.pausedAt) return current

  const now = Date.now()
  const remaining = getRemainingMs(current, now)
  const paused: PomodoroSession = {
    ...current,
    remaining,
    pausedAt: now,
  }

  await PomodoroAlarm.clear()
  await PomodoroService.setCurrent(paused)
  setActiveBadge()
  return paused
}

const resume = async () => {
  const { current } = await PomodoroService.data()
  if (!current?.pausedAt) return current

  const remaining = current.remaining || 0
  if (remaining <= 0) {
    return completeCurrentPhase({ forceAdvance: true })
  }

  const resumed: PomodoroSession = {
    ...current,
    pausedAt: 0,
    remaining: 0,
    createdAt: Date.now(),
    start: remaining,
  }

  await PomodoroService.setCurrent(resumed)
  await PomodoroAlarm.schedule(resumed)
  setActiveBadge()
  return resumed
}

const cancel = async () => {
  await PomodoroAlarm.clear()
  await PomodoroService.setCurrent(null)
  clearBadge()
}

const skip = async () => {
  const { current } = await PomodoroService.data()
  if (!current) return null

  await PomodoroAlarm.clear()
  return completeCurrentPhase({ forceAdvance: true })
}

const handleAlarm = async (name: string) => {
  const { current } = await PomodoroService.data()
  if (!PomodoroAlarm.matches(name, current)) return null
  return completeIfDue()
}

const syncFromStorage = async () => {
  const { settings, current } = await PomodoroService.data()

  if (!current) {
    clearBadge()
    await PomodoroAlarm.clear()
    return { settings, current: null }
  }

  if (current.pausedAt) {
    setActiveBadge()
    await PomodoroAlarm.clear()
    return { settings, current }
  }

  if (getRemainingMs(current) <= 0) {
    const next = await completeIfDue()
    const data = await PomodoroService.data()
    return { settings: data.settings, current: next ?? data.current }
  }

  await PomodoroAlarm.schedule(current)
  setActiveBadge()
  return { settings, current }
}

export const PomodoroRuntime = {
  start,
  pause,
  resume,
  cancel,
  skip,
  handleAlarm,
  syncFromStorage,
  completeIfDue,
  getRemainingMs,
}
