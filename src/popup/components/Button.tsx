import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'outline' | 'dark' | 'ghost' | 'icon'

type ButtonProps = {
  variant?: ButtonVariant
  dense?: boolean
  block?: boolean
  children?: ReactNode
} & ButtonHTMLAttributes<HTMLButtonElement>

const variantClassName: Record<ButtonVariant, string> = {
  primary:
    'h-11 border-none bg-orange px-4 text-sm font-semibold text-white hover:bg-orange-soft',
  outline:
    'h-11 border border-grey-border bg-white px-4 text-sm font-semibold text-navy hover:bg-grey-light',
  dark: 'h-11 border-none bg-navy px-4 text-sm font-semibold text-white hover:bg-navy-soft',
  ghost:
    'h-11 border-none bg-transparent px-3 text-sm font-semibold text-grey-muted hover:bg-grey-light hover:text-navy',
  icon: 'h-10 w-10 shrink-0 border border-grey-border bg-white text-navy hover:border-orange/40 hover:bg-orange-muted hover:text-orange',
}

const Button = ({
  variant = 'primary',
  dense = false,
  block = false,
  children,
  className = '',
  ...props
}: ButtonProps) => {
  return (
    <button
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl outline-none transition select-none disabled:cursor-not-allowed disabled:opacity-60 ${dense ? 'h-9 px-3 text-xs' : ''} ${block ? 'w-full' : ''} ${variantClassName[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
