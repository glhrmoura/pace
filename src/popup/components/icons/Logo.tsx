import logoMark from '@/popup/assets/logo-mark.png'

type LogoIconProps = {
  size?: number
}

const LogoIcon = ({ size = 20 }: LogoIconProps) => {
  return (
    <img
      src={logoMark}
      alt=""
      width={size}
      height={size}
      className="block shrink-0"
      draggable={false}
    />
  )
}

export default LogoIcon
