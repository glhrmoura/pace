import {
  APP_LOCALES,
  DEFAULT_APP_SETTINGS,
  type AppLocale,
  type AppSettings,
} from '@/shared/types/settings'

const STORAGE_KEY = 'paceSettings'
const CACHE_KEY = 'paceSettingsCache'

const isLocale = (value: unknown): value is AppLocale =>
  typeof value === 'string' && APP_LOCALES.includes(value as AppLocale)

const normalize = (value?: Partial<AppSettings> | null): AppSettings => ({
  notificationsEnabled:
    typeof value?.notificationsEnabled === 'boolean'
      ? value.notificationsEnabled
      : DEFAULT_APP_SETTINGS.notificationsEnabled,
  locale: isLocale(value?.locale) ? value.locale : DEFAULT_APP_SETTINGS.locale,
})

const writeCache = (settings: AppSettings) => {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(settings))
  } catch {
    return
  }
}

const getCached = (): AppSettings => {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    if (!raw) return DEFAULT_APP_SETTINGS
    return normalize(JSON.parse(raw) as Partial<AppSettings>)
  } catch {
    return DEFAULT_APP_SETTINGS
  }
}

const get = async (): Promise<AppSettings> => {
  const result = await chrome.storage.local.get(STORAGE_KEY)
  const settings = normalize(
    result[STORAGE_KEY] as Partial<AppSettings> | undefined,
  )
  writeCache(settings)
  return settings
}

const set = async (settings: AppSettings): Promise<void> => {
  const next = normalize(settings)
  writeCache(next)
  await chrome.storage.local.set({ [STORAGE_KEY]: next })
}

const update = async (
  patch: Partial<AppSettings>,
): Promise<AppSettings> => {
  const current = await get()
  const next = normalize({ ...current, ...patch })
  await set(next)
  return next
}

export const SettingsService = {
  get,
  getCached,
  set,
  update,
}
