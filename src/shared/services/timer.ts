import type { TimerProps } from '@/shared/types/timer'

interface TimerStorage {
  list: TimerProps[]
  current: TimerProps | null
}

const storage: TimerStorage = {
  list: [],
  current: null,
}

const data = async (): Promise<TimerStorage> => {
  const result = await chrome.storage.local.get('timer')
  return result.timer || storage
}

const getTimer = async (): Promise<TimerProps | undefined> => {
  const { current } = await data()
  return current ?? undefined
}

const updateStorage = async (newData: Partial<TimerStorage>) => {
  const existingData = await data()
  const updated = { ...existingData, ...newData }
  await chrome.storage.local.set({ timer: updated })
}

const setTimer = async (timer: TimerProps | null): Promise<void> => {
  await updateStorage({ current: timer })
}

const addTimerToList = async (timer: TimerProps): Promise<void> => {
  const { list } = await data()
  await updateStorage({ list: [...list, timer] })
}

const resetList = async (): Promise<void> => {
  await updateStorage({ list: [] })
}

const init = async (): Promise<void> => {
  if (await data()) return
  await chrome.storage.local.set({ timer: storage })
}

;(async () => {
  await init()
})()

export const TimerService = {
  data,
  getTimer,
  setTimer,
  addTimerToList,
  resetList,
}
