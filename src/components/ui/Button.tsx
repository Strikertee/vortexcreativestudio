import type { HTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

type ButtonVariant =
  | 'primary'
  | 'light'
  | 'outline-light'
  | 'outline-dark'
  | 'ghost-light'
  | 'ghost-dark'

type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps extends Omit<HTMLAttributes<HTMLElement>, 'className' | 'children'> {
  children: ReactNode
  className?: string
  variant?: ButtonVariant
  size?: ButtonSize
  /** Internal route (renders a React Router link). */
  to?: string
  /** External or protocol link such as mailto:, tel: or https://wa.me. */
  href?: string
  /** Opens external links in a new tab with safe rel attributes. */
  external?: boolean
  icon?: ReactNode
  iconPosition?: 'left' | 'right'
  /** Only used when rendering a native button. */
  type?: 'button' | 'submit' | 'reset'
  /** Only used when rendering a native button. */
  disabled?: boolean
}

const baseClasses =
  'group inline-flex items-center justify-center gap-2.5 rounded-full font-medium tracking-[-0.01em] transition-[background-color,border-color,color,box-shadow,transform] duration-300 ease-out active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60 disabled:active:translate-y-0'

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-11 px-5 text-[0.8125rem]',
  md: 'h-12 px-6 text-sm',
  lg: 'h-14 px-7 text-[0.9375rem]',
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-white shadow-[0_14px_34px_-18px_rgba(112,0,240,0.95)] hover:bg-primary-bright hover:shadow-[0_18px_38px_-16px_rgba(112,0,240,0.85)]',
  light: 'bg-white text-midnight hover:bg-lavender',
  'outline-light':
    'border border-white/20 bg-white/[0.03] text-white hover:border-white/50 hover:bg-white/[0.07]',
  'outline-dark':
    'border border-midnight/15 bg-transparent text-midnight hover:border-midnight/40 hover:bg-midnight/[0.04]',
  'ghost-light': 'bg-transparent text-white hover:bg-white/[0.06]',
  'ghost-dark': 'bg-transparent text-midnight hover:bg-midnight/[0.05]',
}

export function Button({
  children,
  className,
  variant = 'primary',
  size = 'md',
  to,
  href,
  external = false,
  icon,
  iconPosition = 'right',
  type = 'button',
  disabled,
  onClick,
  ...rest
}: ButtonProps) {
  const classes = cn(baseClasses, sizeClasses[size], variantClasses[variant], className)

  const iconNode = icon ? (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex shrink-0 items-center transition-transform duration-300 ease-out',
        iconPosition === 'right' && 'group-hover:translate-x-0.5',
      )}
    >
      {icon}
    </span>
  ) : null

  const content = (
    <>
      {iconPosition === 'left' ? iconNode : null}
      <span>{children}</span>
      {iconPosition === 'right' ? iconNode : null}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick} {...rest}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        onClick={onClick}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {content}
      </a>
    )
  }

  return (
    <button type={type} className={classes} disabled={disabled} onClick={onClick} {...rest}>
      {content}
    </button>
  )
}
