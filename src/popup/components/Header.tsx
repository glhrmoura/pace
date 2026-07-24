import LogoIcon from './icons/Logo'

const Header = () => {
  return (
    <header className="flex items-center bg-orange px-3 py-3">
      <LogoIcon size={20} />
      <h1 className="m-0 ml-2 text-xl font-semibold text-white">Pace</h1>
    </header>
  )
}

export default Header
