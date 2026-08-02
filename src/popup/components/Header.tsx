import { ArrowLeft, Settings } from 'lucide-react'
import LogoIcon from '@/popup/components/icons/Logo'
import { useSettings } from '@/shared/contexts/settings'

type HeaderProps = {
  view: 'home' | 'settings'
  onOpenSettings: () => void
  onBack: () => void
}

const Header = ({ view, onOpenSettings, onBack }: HeaderProps) => {
  const { t } = useSettings()
  const isSettings = view === 'settings'

  return (
    <header className="flex items-center gap-2.5 border-b border-grey-border bg-orange px-4 py-3">
      <div className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border-none bg-white/15">
        <LogoIcon size={26} />
      </div>
      <div className="min-w-0 flex-1">
        <h1 className="m-0 text-sm font-semibold tracking-tight text-white">
          {isSettings ? t('settings.title') : 'Pace'}
        </h1>
        <p className="m-0 text-[11px] font-medium text-white/80">
          {isSettings ? t('settings.subtitle') : t('app.tagline')}
        </p>
      </div>
      {isSettings ? (
        <button
          type="button"
          aria-label={t('common.back')}
          className="inline-flex size-9 cursor-pointer items-center justify-center rounded-lg border-none bg-white/15 text-white outline-none transition hover:bg-white/25"
          onClick={onBack}
        >
          <ArrowLeft size={18} strokeWidth={2.25} />
        </button>
      ) : (
        <button
          type="button"
          aria-label={t('common.settings')}
          className="inline-flex size-9 cursor-pointer items-center justify-center rounded-lg border-none bg-white/15 text-white outline-none transition hover:bg-white/25"
          onClick={onOpenSettings}
        >
          <Settings size={18} strokeWidth={2.25} />
        </button>
      )}
    </header>
  )
}

export default Header
