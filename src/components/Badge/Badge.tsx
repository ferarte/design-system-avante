import { HTMLAttributes } from 'react'
import styles from './Badge.module.css'

export type BadgeVariant = 'primary' | 'success' | 'warning' | 'error' | 'neutral'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
  dot?: boolean
}

export function Badge({ variant = 'neutral', dot = false, children, className, ...props }: BadgeProps) {
  return (
    <span
      className={[styles.badge, styles[variant], dot ? styles.dot : '', className ?? ''].filter(Boolean).join(' ')}
      {...props}
    >
      {dot && <span className={styles.dotIndicator} />}
      {children}
    </span>
  )
}
