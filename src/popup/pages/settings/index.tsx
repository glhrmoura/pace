import { useSettings } from '@/shared/contexts/settings'
import { APP_LOCALES, type AppLocale } from '@/shared/types/settings'
import type { MessageKey } from '@/shared/i18n/types'

const SettingsPage = () => {
  const { settings, t, setNotificationsEnabled, setLocale } = useSettings()

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-2xl bg-grey-light px-4 py-4">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="m-0 text-sm font-semibold text-navy">
              {t('settings.notifications')}
            </p>
            <p className="m-0 mt-1 text-xs text-grey-muted">
              {t('settings.notificationsHint')}
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={settings.notificationsEnabled}
            aria-label={t('settings.notifications')}
            className={`relative h-7 w-12 shrink-0 cursor-pointer rounded-full border-none outline-none transition ${settings.notificationsEnabled ? 'bg-orange' : 'bg-grey-border'}`}
            onClick={() =>
              setNotificationsEnabled(!settings.notificationsEnabled)
            }
          >
            <span
              className={`absolute top-0.5 left-0.5 h-6 w-6 rounded-full bg-white transition ${settings.notificationsEnabled ? 'translate-x-5' : 'translate-x-0'}`}
            />
          </button>
        </div>
      </div>

      <div className="rounded-2xl bg-grey-light px-4 py-4">
        <p className="m-0 text-sm font-semibold text-navy">
          {t('settings.language')}
        </p>
        <p className="m-0 mt-1 text-xs text-grey-muted">
          {t('settings.languageHint')}
        </p>
        <select
          className="mt-3 h-11 w-full cursor-pointer rounded-xl border border-grey-border bg-white px-3 text-sm font-semibold text-navy outline-none"
          value={settings.locale}
          aria-label={t('settings.language')}
          onChange={({ target }) => setLocale(target.value as AppLocale)}
        >
          {APP_LOCALES.map((locale) => (
            <option key={locale} value={locale}>
              {t(`settings.locale.${locale}` as MessageKey)}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}

export default SettingsPage
