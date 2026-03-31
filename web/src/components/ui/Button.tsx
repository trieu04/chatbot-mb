import type { ButtonHTMLAttributes, ComponentType, SVGProps } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
type ButtonSize = 'sm' | 'md' | 'icon'
type IconComponent = ComponentType<SVGProps<SVGSVGElement>>

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
  leftIcon?: IconComponent
  rightIcon?: IconComponent
  fullWidth?: boolean
}

const baseClasses =
  'inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-transparent font-medium transition outline-none focus-visible:ring-2 focus-visible:ring-[#3a44ec]/25 disabled:cursor-not-allowed disabled:opacity-60'

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-[#3a44ec] text-white hover:bg-[#3240f0] shadow-[0_12px_24px_rgba(58,68,236,0.16)]',
  secondary: 'border-[#3a44ec] bg-white text-[#3a44ec] hover:bg-[#f5f7ff]',
  ghost: 'bg-transparent text-[#656565] hover:bg-[#f7f8fb]',
  danger: 'bg-[#dc2626] text-white hover:bg-[#b91c1c]',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-10 px-3 text-sm',
  md: 'h-12 px-4 text-base',
  icon: 'h-10 w-10 rounded-full p-0',
}

const iconClasses: Record<ButtonSize, string> = {
  sm: 'h-4 w-4',
  md: 'h-4 w-4',
  icon: 'h-5 w-5',
}

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ')
}

function Button({
  children,
  className,
  fullWidth = false,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  size = 'md',
  type = 'button',
  variant = 'primary',
  ...props
}: ButtonProps) {
  const iconClassName = iconClasses[size]

  return (
    <button
      {...props}
      className={cn(baseClasses, variantClasses[variant], sizeClasses[size], fullWidth && 'w-full', className)}
      type={type}
    >
      {LeftIcon ? <LeftIcon aria-hidden="true" className={iconClassName} /> : null}
      {children}
      {RightIcon ? <RightIcon aria-hidden="true" className={iconClassName} /> : null}
    </button>
  )
}

export default Button
