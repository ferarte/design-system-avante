import { useEffect, useState } from 'react'

export interface Viewport {
  width: number
  isSmallMobile: boolean   // < 375px
  isLargeMobile: boolean   // 375–767px
  isMobile: boolean        // < 768px
  isTablet: boolean        // 768–1023px
  isDesktop: boolean       // ≥ 1024px
}

const SSR_DEFAULT_WIDTH = 1280

export function useViewport(): Viewport {
  const [width, setWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : SSR_DEFAULT_WIDTH
  )

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return {
    width,
    isSmallMobile: width < 375,
    isLargeMobile: width >= 375 && width < 768,
    isMobile: width < 768,
    isTablet: width >= 768 && width < 1024,
    isDesktop: width >= 1024,
  }
}

/** Pick a value based on the current viewport. Falls back to desktop. */
export function pick<T>(v: Viewport, opts: { smallMobile?: T; largeMobile?: T; mobile?: T; tablet?: T; desktop: T }): T {
  if (v.isSmallMobile && opts.smallMobile !== undefined) return opts.smallMobile
  if (v.isLargeMobile && opts.largeMobile !== undefined) return opts.largeMobile
  if (v.isMobile && opts.mobile !== undefined) return opts.mobile
  if (v.isTablet && opts.tablet !== undefined) return opts.tablet
  return opts.desktop
}

/** Compute grid-template-columns string based on viewport. */
export function cols(v: Viewport, desktop: number, opts: { mobile?: number; smallMobile?: number; tablet?: number } = {}): string {
  const mobile = opts.mobile ?? Math.min(2, desktop)
  const smallMobile = opts.smallMobile ?? 1
  const tablet = opts.tablet ?? desktop
  const n = v.isSmallMobile ? smallMobile : v.isLargeMobile ? mobile : v.isTablet ? tablet : desktop
  return n === 1 ? '1fr' : `repeat(${n}, 1fr)`
}

/** Page padding helper — tighter on mobile. */
export function pagePad(v: Viewport): string {
  if (v.isSmallMobile) return '24px 16px'
  if (v.isMobile) return '32px 20px'
  return '48px 64px'
}
