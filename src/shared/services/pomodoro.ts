import { DEFAULT_POMODORO_SETTINGS } from '@/shared/models/pomodoro'
import type {
  PomodoroSession,
  PomodoroSettings,
} from '@/shared/types/pomodoro'

interface PomodoroStorage {
  settings: PomodoroSettings
  current: PomodoroSession | null
}

const storage: PomodoroStorage = {
  settings: DEFAULT_POMODORO_SETTINGS,
  current: null,
}

const data = async (): Promise<PomodoroStorage> => {
  const result = await chrome.storage.local.get('pomodoro')
  const stored = result.pomodoro as PomodoroStorage | undefined
  if (!stored) return storage
  return {
    settings: { ...DEFAULT_POMODORO_SETTINGS, ...stored.settings },
    current: stored.current ?? null,
  }
}

const updateStorage = async (newData: Partial<PomodoroStorage>) => {
  const existingData = await data()
  const updated = { ...existingData, ...newData }
  await chrome.storage.local.set({ pomodoro: updated })
}

const setSettings = async (settings: PomodoroSettings): Promise<void> => {
  await updateStorage({ settings })
}

const setCurrent = async (current: PomodoroSession | null): Promise<void> => {
  await updateStorage({ current })
}

const init = async (): Promise<void> => {
  if (await data()) return
  await chrome.storage.local.set({ pomodoro: storage })
}

;(async () => {
  await init()
})()

export const PomodoroService = {
  data,
  setSettings,
  setCurrent,
}
