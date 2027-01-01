'use client'

import { useEffect } from 'react'

/**
 * Sets data-scrolled="true|false" on the header. The header's styles react to it with plain CSS,
 * so scrolling never re-renders any React component.
 * Hysteresis (64px down, 12px up) stops the header flickering when its height changes.
 */
export function ScrollState({ targetId }: { targetId: string }) {
  useEffect(() => {
    const header = document.getElementById(targetId)
    if (!header) return

    let scrolled = false
    const update = () => {
      const y = window.scrollY
      const next = scrolled ? y > 12 : y > 64
      if (next !== scrolled) {
        scrolled = next
        header.dataset.scrolled = String(next)
      }
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [targetId])

  return null
}
