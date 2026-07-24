import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'outline' | 'dark' | 'light'

type ButtonProps = {
  variant?: ButtonVariant
  dense?: boolean
  block?: boolean
  upper?: boolean
  icon?: ReactNode
  children?: ReactNode
} & ButtonHTMLAttributes<HTMLButtonElement>

const variantClassName: Record<ButtonVariant, string> = {
  primary: 'border-none bg-orange text-white hover:bg-orange-soft',
  outline: 'border border-navy bg-transparent text-navy hover:bg-grey-light',
  dark: 'border-none bg-navy text-white hover:bg-navy/90',
  light: 'border-none bg-white text-navy hover:bg-grey-light',
}

const Button = ({
  variant = 'primary',
  dense = false,
  block = false,
  upper = false,
  icon,
  children,
  className = '',
  ...props
}: ButtonProps) => {
  return (
    <button
      className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md text-xs font-normal outline-none transition select-none disabled:cursor-not-allowed disabled:opacity-60 ${dense ? 'px-3.5 py-2' : 'px-4 py-3.5'} ${block ? 'w-full' : ''} ${upper ? 'uppercase' : ''} ${variantClassName[variant]} ${className}`}
      {...props}
    >
      {icon}
      {children}
    </button>
  )
}

export default Button
