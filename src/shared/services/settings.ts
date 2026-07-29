import {
  APP_LOCALES,
  DEFAULT_APP_SETTINGS,
  type AppLocale,
  type AppSettings,
} from '@/shared/types/settings'

const STORAGE_KEY = 'paceSettings'

const isLocale = (value: unknown): value is AppLocale =>
  typeof value === 'string' && APP_LOCALES.includes(value as AppLocale)

const normalize = (value?: Partial<AppSettings> | null): AppSettings => ({
  notificationsEnabled:
    typeof value?.notificationsEnabled === 'boolean'
      ? value.notificationsEnabled
      : DEFAULT_APP_SETTINGS.notificationsEnabled,
  locale: isLocale(value?.locale) ? value.locale : DEFAULT_APP_SETTINGS.locale,
})

const get = async (): Promise<AppSettings> => {
  const result = await chrome.storage.local.get(STORAGE_KEY)
  return normalize(result[STORAGE_KEY] as Partial<AppSettings> | undefined)
}

const set = async (settings: AppSettings): Promise<void> => {
  await chrome.storage.local.set({ [STORAGE_KEY]: normalize(settings) })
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
  set,
  update,
}
