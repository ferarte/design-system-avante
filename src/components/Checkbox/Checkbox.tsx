import { InputHTMLAttributes, forwardRef, useId } from 'react'
import styles from './Checkbox.module.css'

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: string
  hint?: string
  error?: string
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, hint, error, className, id, disabled, ...props }, ref) => {
    const generatedId = useId()
    const inputId = id ?? generatedId

    return (
      <div className={[styles.wrapper, disabled ? styles.disabled : ''].filter(Boolean).join(' ')}>
        <label className={styles.label} htmlFor={inputId}>
          <input
            ref={ref}
            type="checkbox"
            id={inputId}
            disabled={disabled}
            className={[styles.input, className ?? ''].filter(Boolean).join(' ')}
            {...props}
          />
          <span className={[styles.box, error ? styles.hasError : ''].filter(Boolean).join(' ')} aria-hidden="true">
            <svg className={styles.checkmark} viewBox="0 0 10 8" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 3.5L3.5 6.5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          {label && <span className={styles.labelText}>{label}</span>}
        </label>
        {error && <span className={styles.error}>{error}</span>}
        {hint && !error && <span className={styles.hint}>{hint}</span>}
      </div>
    )
  }
)

Checkbox.displayName = 'Checkbox'
