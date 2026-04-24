import { HTMLAttributes, ElementType } from 'react'
import styles from './Typography.module.css'

type TypographyVariant =
  | 'display-lg'
  | 'display-md'
  | 'display-sm'
  | 'heading-xl'
  | 'heading-lg'
  | 'heading-md'
  | 'heading-sm'
  | 'heading-xs'
  | 'body-lg'
  | 'body-md'
  | 'body-sm'
  | 'label-lg'
  | 'label-md'
  | 'label-sm'
  | 'caption'
  | 'overline'

const defaultTags: Record<TypographyVariant, ElementType> = {
  'display-lg': 'h1',
  'display-md': 'h1',
  'display-sm': 'h2',
  'heading-xl': 'h2',
  'heading-lg': 'h3',
  'heading-md': 'h4',
  'heading-sm': 'h5',
  'heading-xs': 'h6',
  'body-lg':    'p',
  'body-md':    'p',
  'body-sm':    'p',
  'label-lg':   'span',
  'label-md':   'span',
  'label-sm':   'span',
  'caption':    'span',
  'overline':   'span',
}

export interface TypographyProps extends HTMLAttributes<HTMLElement> {
  variant?: TypographyVariant
  as?: ElementType
  color?: string
}

export function Typography({ variant = 'body-md', as, color, style, className, children, ...props }: TypographyProps) {
  const Tag = as ?? defaultTags[variant]
  const variantClass = styles[variant.replace('-', '_')]

  return (
    <Tag
      className={[styles.base, variantClass, className].filter(Boolean).join(' ')}
      style={{ color, ...style }}
      {...props}
    >
      {children}
    </Tag>
  )
}
