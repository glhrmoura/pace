const STORAGE_KEY = 'paceActiveTab'

export const getActiveTab = async (): Promise<string | null> => {
  const result = await chrome.storage.local.get(STORAGE_KEY)
  const value = result[STORAGE_KEY]
  return typeof value === 'string' ? value : null
}

export const setActiveTab = async (id: string): Promise<void> => {
  await chrome.storage.local.set({ [STORAGE_KEY]: id })
}
