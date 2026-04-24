import { InputHTMLAttributes, forwardRef, useId } from 'react'
import styles from './Radio.module.css'

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: string
  hint?: string
  error?: string
}

export const Radio = forwardRef<HTMLInputElement, RadioProps>(
  ({ label, hint, error, className, id, disabled, ...props }, ref) => {
    const generatedId = useId()
    const inputId = id ?? generatedId

    return (
      <div className={[styles.wrapper, disabled ? styles.disabled : ''].filter(Boolean).join(' ')}>
        <label className={styles.label} htmlFor={inputId}>
          <input
            ref={ref}
            type="radio"
            id={inputId}
            disabled={disabled}
            className={[styles.input, className ?? ''].filter(Boolean).join(' ')}
            {...props}
          />
          <span className={[styles.circle, error ? styles.hasError : ''].filter(Boolean).join(' ')} aria-hidden="true">
            <span className={styles.dot} />
          </span>
          {label && <span className={styles.labelText}>{label}</span>}
        </label>
        {error && <span className={styles.error}>{error}</span>}
        {hint && !error && <span className={styles.hint}>{hint}</span>}
      </div>
    )
  }
)

Radio.displayName = 'Radio'
