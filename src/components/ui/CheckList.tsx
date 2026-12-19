import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

interface CheckListProps {
  items: readonly string[]
  theme?: 'on-light' | 'on-dark'
  className?: string
  itemClassName?: string
}

export function CheckList({ items, theme = 'on-light', className, itemClassName }: CheckListProps) {
  const isDark = theme === 'on-dark'

  return (
    <ul className={cn('space-y-3.5', className)}>
      {items.map((item) => (
        <li key={item} className={cn('flex items-start gap-3', itemClassName)}>
          <span
            className={cn(
              'mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full',
              isDark ? 'bg-glow/15 text-glow' : 'bg-primary/10 text-primary',
            )}
            aria-hidden="true"
          >
            <Check className="h-3 w-3" strokeWidth={2.5} />
          </span>
          <span className={cn('text-[0.95rem] leading-relaxed', isDark ? 'text-white/75' : 'text-ink-soft')}>
            {item}
          </span>
        </li>
      ))}
    </ul>
  )
}
