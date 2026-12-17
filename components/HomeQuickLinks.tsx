'use client'

import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import homeQuickLinks from '@/data/homeQuickLinks'
import HomeLinkArt from './HomeLinkArt'
import Link from './Link'
import styles from './HomeQuickLinks.module.css'

export default function HomeQuickLinks() {
  const railRef = useRef<HTMLUListElement>(null)
  const indicatorRef = useRef<HTMLSpanElement>(null)
  const drag = useRef<{ start: number; left: number } | null>(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  useEffect(() => {
    const rail = railRef.current!
    const indicator = indicatorRef.current!
    const update = () => {
      const { scrollWidth, clientWidth, scrollLeft } = rail
      const max = scrollWidth - clientWidth
      const left = Math.max(0, Math.min(scrollLeft, max))
      setAtStart(left < 1)
      setAtEnd(left >= max - 1)
      indicator.style.width = `${(clientWidth / scrollWidth) * 100}%`
      indicator.style.transform = `translateX(${(left / clientWidth) * 100}%)`
    }
    const observer = new ResizeObserver(update)
    observer.observe(rail)
    rail.addEventListener('scroll', update, { passive: true })
    update()
    return () => {
      observer.disconnect()
      rail.removeEventListener('scroll', update)
    }
  }, [])

  function move(direction: 1 | -1) {
    const rail = railRef.current!
    const stops = Array.from(rail.children, (item) => (item as HTMLElement).offsetLeft)
    if (direction === -1) stops.reverse()
    const left = stops.find((stop) => (stop - rail.scrollLeft) * direction > 1)
    if (left !== undefined) rail.scrollTo({ left })
  }

  // Touch and trackpad gestures use the browser's native scrolling and snapping.
  function dragMouse(event: PointerEvent<HTMLUListElement>) {
    if (!drag.current || event.pointerType !== 'mouse') return
    if (!(event.buttons & 1)) return endDrag(event)
    const rail = event.currentTarget
    const delta = event.clientX - drag.current.start
    if (!rail.hasPointerCapture(event.pointerId)) {
      if (Math.abs(delta) < 6) return
      rail.setPointerCapture(event.pointerId)
      rail.dataset.dragging = 'true'
    }
    rail.scrollLeft = drag.current.left - delta
  }

  function endDrag(event: PointerEvent<HTMLUListElement>) {
    drag.current = null
    delete event.currentTarget.dataset.dragging
  }

  return (
    <nav id="quick-links" className={styles.navigation} aria-label="Quick links">
      <ul
        ref={railRef}
        id="quick-links-list"
        className={styles.rail}
        onPointerDown={(event) => {
          if (event.pointerType === 'mouse' && event.button === 0) {
            drag.current = { start: event.clientX, left: event.currentTarget.scrollLeft }
          }
        }}
        onPointerMove={dragMouse}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
      >
        {homeQuickLinks.map(({ id, title, href }, index) => (
          <li key={id}>
            <Link
              href={href}
              className={styles.link}
              data-link={id}
              draggable={false}
              onFocus={({ currentTarget: link }) => {
                if (!link.matches(':focus-visible')) return
                const rail = railRef.current!
                // Native focus scrolling can leave the next card only partly visible.
                const left = link.offsetLeft - rail.scrollLeft
                if (left < -1 || left + link.offsetWidth > rail.clientWidth + 1) {
                  rail.scrollTo({ left: link.offsetLeft })
                }
              }}
              onKeyDown={(event) => {
                if (event.altKey || event.metaKey || event.ctrlKey) return
                if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
                event.preventDefault()
                const next = index + (event.key === 'ArrowLeft' ? -1 : 1)
                railRef.current?.children[next]?.querySelector('a')?.focus()
              }}
            >
              <span className={styles.label}>
                {title}
                <ArrowUpRight aria-hidden="true" />
              </span>
              <HomeLinkArt id={id} />
            </Link>
          </li>
        ))}
      </ul>
      <div className={styles.controls}>
        <div className={styles.track} aria-hidden="true">
          <span ref={indicatorRef} />
        </div>
        <button
          type="button"
          aria-label="Previous quick link"
          aria-controls="quick-links-list"
          disabled={atStart}
          onClick={() => move(-1)}
        >
          <ArrowLeft aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label="Next quick link"
          aria-controls="quick-links-list"
          disabled={atEnd}
          onClick={() => move(1)}
        >
          <ArrowRight aria-hidden="true" />
        </button>
      </div>
    </nav>
  )
}
