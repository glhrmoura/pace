import type { PomodoroSession } from '@/shared/types/pomodoro'
import { getRemainingMs } from '@/shared/utils/pomodoro'

const alarmName = (sessionId: string) => `pomodoro:${sessionId}`

const clearAll = async () => {
  const alarms = await chrome.alarms.getAll()
  await Promise.all(
    alarms
      .filter((alarm) => alarm.name.startsWith('pomodoro:'))
      .map((alarm) => chrome.alarms.clear(alarm.name)),
  )
}

const schedule = async (session: PomodoroSession) => {
  if (!session.id || session.pausedAt) {
    await clearAll()
    return
  }

  const remainingMs = getRemainingMs(session)
  await clearAll()

  if (remainingMs <= 0) return

  await chrome.alarms.create(alarmName(session.id), {
    when: Date.now() + remainingMs,
  })
}

const clear = async () => {
  await clearAll()
}

const matches = (name: string, session: PomodoroSession | null) => {
  if (!session?.id) return false
  return name === alarmName(session.id)
}

export const PomodoroAlarm = {
  schedule,
  clear,
  matches,
}
