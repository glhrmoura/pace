import { ChevronDown } from 'lucide-react'
import { useSettings } from '@/shared/contexts/settings'
import { usePomodoro } from '@/shared/contexts/pomodoro'
import { APP_LOCALES, type AppLocale } from '@/shared/types/settings'
import type { MessageKey } from '@/shared/i18n/types'

type ToggleProps = {
  checked: boolean
  label: string
  onChange: (checked: boolean) => void
}

const Toggle = ({ checked, label, onChange }: ToggleProps) => {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className={`relative h-7 w-12 shrink-0 cursor-pointer rounded-full border-none outline-none transition ${checked ? 'bg-orange' : 'bg-grey-border'}`}
      onClick={() => onChange(!checked)}
    >
      <span
        className={`absolute top-0.5 left-0.5 h-6 w-6 rounded-full bg-white transition ${checked ? 'translate-x-5' : 'translate-x-0'}`}
      />
    </button>
  )
}

const SettingsPage = () => {
  const { settings, t, setNotificationsEnabled, setLocale } = useSettings()
  const { settings: pomodoroSettings, updateSettings } = usePomodoro()

  return (
    <div className="flex flex-col gap-5">
      <section className="flex flex-col gap-3">
        <h2 className="m-0 text-[11px] font-semibold tracking-wide text-grey-muted uppercase">
          {t('settings.general')}
        </h2>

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
            <Toggle
              checked={settings.notificationsEnabled}
              label={t('settings.notifications')}
              onChange={setNotificationsEnabled}
            />
          </div>
        </div>

        <div className="rounded-2xl bg-grey-light px-4 py-4">
          <p className="m-0 text-sm font-semibold text-navy">
            {t('settings.language')}
          </p>
          <p className="m-0 mt-1 text-xs text-grey-muted">
            {t('settings.languageHint')}
          </p>
          <div className="relative mt-3">
            <select
              className="h-11 w-full cursor-pointer appearance-none rounded-xl border border-grey-border bg-white pr-10 pl-3 text-sm font-semibold text-navy outline-none"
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
            <ChevronDown
              size={16}
              strokeWidth={2.25}
              className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-navy"
            />
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="m-0 text-[11px] font-semibold tracking-wide text-grey-muted uppercase">
          {t('settings.pomodoro')}
        </h2>

        <div className="rounded-2xl bg-grey-light px-4 py-4">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="m-0 text-sm font-semibold text-navy">
                {t('settings.autoAdvance')}
              </p>
              <p className="m-0 mt-1 text-xs text-grey-muted">
                {t('settings.autoAdvanceHint')}
              </p>
            </div>
            <Toggle
              checked={pomodoroSettings.autoAdvance}
              label={t('settings.autoAdvance')}
              onChange={(autoAdvance) =>
                updateSettings({ ...pomodoroSettings, autoAdvance })
              }
            />
          </div>
        </div>
      </section>
    </div>
  )
}

export default SettingsPage
