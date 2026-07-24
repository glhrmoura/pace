import { Gauge } from 'lucide-react'

const Header = () => {
  return (
    <header className="flex items-center gap-2.5 border-b border-grey-border bg-orange px-4 py-3">
      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15 text-white">
        <Gauge size={18} strokeWidth={2.25} />
      </div>
      <div className="min-w-0">
        <h1 className="m-0 text-sm font-semibold tracking-tight text-white">
          Pace
        </h1>
        <p className="m-0 text-[11px] font-medium text-white/80">
          Take control of your time
        </p>
      </div>
    </header>
  )
}

export default Header
