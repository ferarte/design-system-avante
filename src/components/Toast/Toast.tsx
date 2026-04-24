import { ReactNode, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import styles from './Toast.module.css'

export type ToastVariant = 'info' | 'success' | 'warning' | 'error'

export interface ToastProps {
  open: boolean
  onClose?: () => void
  variant?: ToastVariant
  title?: string
  description?: string
  duration?: number
  action?: ReactNode
}

const icons: Record<ToastVariant, ReactNode> = {
  info: (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="9" cy="9" r="7.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9 8.25v4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="9" cy="5.625" r="0.75" fill="currentColor" />
    </svg>
  ),
  success: (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="9" cy="9" r="7.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M6 9.375l2.25 2.625L12 6.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  warning: (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M9 2.25L16.5 15.75H1.5L9 2.25z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 7.5v3.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="9" cy="13.125" r="0.75" fill="currentColor" />
    </svg>
  ),
  error: (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="9" cy="9" r="7.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M11.25 6.75l-4.5 4.5M6.75 6.75l4.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
}

export function Toast({ open, onClose, variant = 'info', title, description, duration = 5000, action }: ToastProps) {
  const [visible, setVisible] = useState(open)

  useEffect(() => {
    setVisible(open)
    if (!open) return
    if (duration <= 0) return
    const timer = setTimeout(() => {
      setVisible(false)
      onClose?.()
    }, duration)
    return () => clearTimeout(timer)
  }, [open, duration, onClose])

  if (!visible) return null

  return createPortal(
    <div className={[styles.toast, styles[variant]].join(' ')} role="alert" aria-live="polite">
      <span className={styles.icon}>{icons[variant]}</span>
      <div className={styles.content}>
        {title && <span className={styles.title}>{title}</span>}
        {description && <span className={styles.description}>{description}</span>}
        {action && <div className={styles.action}>{action}</div>}
      </div>
      <button className={styles.close} onClick={() => { setVisible(false); onClose?.() }} aria-label="Fechar">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M10.5 3.5l-7 7M3.5 3.5l7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
    </div>,
    document.body
  )
}

Toast.displayName = 'Toast'

export interface ToastContainerProps {
  children?: ReactNode
}

export function ToastContainer({ children }: ToastContainerProps) {
  return createPortal(
    <div className={styles.container}>{children}</div>,
    document.body
  )
}
