export type AppLocale = 'en' | 'es' | 'pt-BR'

export interface AppSettings {
  notificationsEnabled: boolean
  locale: AppLocale
}

export const DEFAULT_APP_SETTINGS: AppSettings = {
  notificationsEnabled: true,
  locale: 'en',
}

export const APP_LOCALES: AppLocale[] = ['en', 'es', 'pt-BR']
