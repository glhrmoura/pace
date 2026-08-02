import { useState } from 'react'
import { ChevronDown, Github, Mail } from 'lucide-react'
import packageJson from '../../../../package.json' with { type: 'json' }
import { useSettings } from '@/shared/contexts/settings'
import { usePomodoro } from '@/shared/contexts/pomodoro'
import { APP_LOCALES, type AppLocale } from '@/shared/types/settings'
import type { MessageKey } from '@/shared/i18n/types'

const DEVELOPER_NAME = 'Guilherme Moura'
const DEVELOPER_GITHUB = 'https://github.com/glhrmoura'
const DEVELOPER_EMAIL = 'mouraggui@gmail.com'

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
  const [developerOpen, setDeveloperOpen] = useState(false)

  return (
    <div className="flex flex-col gap-3">
      <section className="flex flex-col gap-2">
        <h2 className="m-0 text-[11px] font-semibold tracking-wide text-grey-muted uppercase">
          {t('settings.general')}
        </h2>

        <div className="rounded-2xl bg-grey-light px-3.5 py-3">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="m-0 text-sm font-semibold text-navy">
                {t('settings.notifications')}
              </p>
              <p className="m-0 mt-0.5 text-xs text-grey-muted">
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

        <div className="rounded-2xl bg-grey-light px-3.5 py-3">
          <p className="m-0 text-sm font-semibold text-navy">
            {t('settings.language')}
          </p>
          <p className="m-0 mt-0.5 text-xs text-grey-muted">
            {t('settings.languageHint')}
          </p>
          <div className="relative mt-2">
            <select
              className="h-10 w-full cursor-pointer appearance-none rounded-xl border border-grey-border bg-white pr-10 pl-3 text-sm font-semibold text-navy outline-none"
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

      <section className="flex flex-col gap-2">
        <h2 className="m-0 text-[11px] font-semibold tracking-wide text-grey-muted uppercase">
          {t('settings.pomodoro')}
        </h2>

        <div className="rounded-2xl bg-grey-light px-3.5 py-3">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="m-0 text-sm font-semibold text-navy">
                {t('settings.autoAdvance')}
              </p>
              <p className="m-0 mt-0.5 text-xs text-grey-muted">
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

      <section className="flex flex-col gap-2 border-t border-grey-border pt-3">
        <div className="overflow-hidden rounded-2xl bg-grey-light">
          <button
            type="button"
            aria-expanded={developerOpen}
            className="flex w-full cursor-pointer items-center justify-between gap-3 border-none bg-transparent px-3.5 py-3 text-left outline-none"
            onClick={() => setDeveloperOpen((open) => !open)}
          >
            <span className="min-w-0">
              <span className="block text-[11px] font-semibold tracking-wide text-grey-muted uppercase">
                {t('settings.developer')}
              </span>
              <span className="mt-0.5 block text-sm font-semibold text-navy">
                {DEVELOPER_NAME}
              </span>
            </span>
            <ChevronDown
              size={16}
              strokeWidth={2.25}
              className={`shrink-0 text-grey-muted transition-transform duration-200 ${developerOpen ? 'rotate-180' : ''}`}
            />
          </button>
          <div
            className={`grid transition-[grid-template-rows] duration-200 ease-out ${developerOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
          >
            <div className="overflow-hidden">
              <div className="flex flex-col gap-0.5 border-t border-grey-border px-2 pt-1 pb-1.5">
                <a
                  href={DEVELOPER_GITHUB}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 rounded-xl px-2 py-1.5 text-sm text-grey-muted no-underline transition hover:bg-black/[0.04] hover:text-navy"
                >
                  <Github size={16} strokeWidth={2.25} className="shrink-0" />
                  GitHub
                </a>
                <a
                  href={`mailto:${DEVELOPER_EMAIL}`}
                  className="flex items-center gap-2.5 rounded-xl px-2 py-1.5 text-sm text-grey-muted no-underline transition hover:bg-black/[0.04] hover:text-navy"
                >
                  <Mail size={16} strokeWidth={2.25} className="shrink-0" />
                  <span className="truncate">{DEVELOPER_EMAIL}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
        <p className="m-0 px-1 text-[10px] tracking-wide text-grey-muted">
          v{packageJson.version}
        </p>
      </section>
    </div>
  )
}

export default SettingsPage
