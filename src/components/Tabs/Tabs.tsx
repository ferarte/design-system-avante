import { ReactNode, useState } from 'react'
import styles from './Tabs.module.css'

export interface TabItem {
  key: string
  label: string
  content?: ReactNode
  disabled?: boolean
}

export interface TabsProps {
  items: TabItem[]
  defaultActiveKey?: string
  activeKey?: string
  onChange?: (key: string) => void
  className?: string
}

export function Tabs({ items, defaultActiveKey, activeKey: controlledKey, onChange, className }: TabsProps) {
  const [internalKey, setInternalKey] = useState(defaultActiveKey ?? items[0]?.key)
  const activeKey = controlledKey ?? internalKey

  const handleClick = (key: string) => {
    if (!controlledKey) setInternalKey(key)
    onChange?.(key)
  }

  const activeItem = items.find((i) => i.key === activeKey)

  return (
    <div className={[styles.container, className ?? ''].filter(Boolean).join(' ')}>
      <div className={styles.tabList} role="tablist">
        {items.map((item) => (
          <button
            key={item.key}
            role="tab"
            aria-selected={item.key === activeKey}
            aria-disabled={item.disabled}
            disabled={item.disabled}
            className={[styles.tab, item.key === activeKey ? styles.active : ''].filter(Boolean).join(' ')}
            onClick={() => !item.disabled && handleClick(item.key)}
          >
            {item.label}
          </button>
        ))}
      </div>
      {activeItem?.content && (
        <div className={styles.panel} role="tabpanel">
          {activeItem.content}
        </div>
      )}
    </div>
  )
}

Tabs.displayName = 'Tabs'
