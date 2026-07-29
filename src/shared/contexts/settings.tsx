import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import type { ReactNode } from 'react'
import { translate } from '@/shared/i18n'
import type { MessageKey } from '@/shared/i18n/types'
import { SettingsService } from '@/shared/services/settings'
import {
  DEFAULT_APP_SETTINGS,
  type AppLocale,
  type AppSettings,
} from '@/shared/types/settings'

interface SettingsContextProps {
  settings: AppSettings
  ready: boolean
  t: (key: MessageKey) => string
  setNotificationsEnabled: (enabled: boolean) => void
  setLocale: (locale: AppLocale) => void
}

const SettingsContext = createContext<SettingsContextProps | undefined>(
  undefined,
)

export const SettingsProvider = ({ children }: { children: ReactNode }) => {
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_APP_SETTINGS)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let cancelled = false

    const load = async () => {
      const stored = await SettingsService.get()
      if (cancelled) return
      setSettings(stored)
      setReady(true)
    }

    void load()

    const onStorage = (
      changes: { [key: string]: chrome.storage.StorageChange },
      area: string,
    ) => {
      if (area !== 'local' || !changes.paceSettings) return
      const next = changes.paceSettings.newValue as AppSettings | undefined
      if (!next) return
      setSettings(next)
    }

    chrome.storage.onChanged.addListener(onStorage)

    return () => {
      cancelled = true
      chrome.storage.onChanged.removeListener(onStorage)
    }
  }, [])

  const t = useCallback(
    (key: MessageKey) => translate(settings.locale, key),
    [settings.locale],
  )

  const setNotificationsEnabled = useCallback((enabled: boolean) => {
    setSettings((current) => {
      const next = { ...current, notificationsEnabled: enabled }
      void SettingsService.set(next)
      return next
    })
  }, [])

  const setLocale = useCallback((locale: AppLocale) => {
    setSettings((current) => {
      const next = { ...current, locale }
      void SettingsService.set(next)
      return next
    })
  }, [])

  const value = useMemo(
    () => ({
      settings,
      ready,
      t,
      setNotificationsEnabled,
      setLocale,
    }),
    [settings, ready, t, setNotificationsEnabled, setLocale],
  )

  return (
    <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
  )
}

export const useSettings = () => {
  const context = useContext(SettingsContext)
  if (!context) {
    throw new Error('useSettings must be used within SettingsProvider')
  }
  return context
}
