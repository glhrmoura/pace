import en from '@/shared/i18n/locales/en'
import es from '@/shared/i18n/locales/es'
import ptBR from '@/shared/i18n/locales/pt-BR'
import type { MessageKey, Messages } from '@/shared/i18n/types'
import type { AppLocale } from '@/shared/types/settings'

const catalogs: Record<AppLocale, Messages> = {
  en,
  es,
  'pt-BR': ptBR,
}

export const translate = (
  locale: AppLocale,
  key: MessageKey,
): string => catalogs[locale]?.[key] ?? catalogs.en[key] ?? key

export const getMessages = (locale: AppLocale): Messages =>
  catalogs[locale] ?? catalogs.en
