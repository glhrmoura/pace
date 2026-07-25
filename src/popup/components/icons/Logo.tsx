type LogoIconProps = {
  size?: number
}

const LogoIcon = ({ size = 20 }: LogoIconProps) => {
  return (
    <svg
      fill="none"
      width={`${size}px`}
      height={`${size}px`}
      viewBox="0 0 117 193"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="12"
        y="149"
        width="92"
        height="34"
        fill="white"
        fillOpacity="0.7"
      />
      <path
        d="M17 68.5432L99.2447 68.5432L69 90.5432H46.2447L17 68.5432Z"
        fill="white"
        fillOpacity="0.7"
      />
      <path
        d="M92 184L25 184C16.1634 184 8.99998 176.837 8.99999 168L8.99999 137.84C8.99999 132.609 11.5571 127.708 15.8479 124.716L49.3479 101.355C54.8468 97.5199 62.1532 97.5199 67.6521 101.355L101.152 124.716C105.443 127.708 108 132.609 108 137.84L108 168C108 176.837 100.837 184 92 184Z"
        stroke="white"
        strokeWidth="18"
      />
      <path
        d="M25 9.00001L92 9.00002C100.837 9.00002 108 16.1635 108 25L108 55.1601C108 60.3911 105.443 65.2918 101.152 68.284L67.6521 91.6455C62.1532 95.4801 54.8468 95.4801 49.3479 91.6455L15.8479 68.284C11.5571 65.2918 8.99999 60.3911 8.99999 55.16L8.99999 25C8.99999 16.1635 16.1634 9.00001 25 9.00001Z"
        stroke="white"
        strokeWidth="18"
      />
    </svg>
  )
}

export default LogoIcon
