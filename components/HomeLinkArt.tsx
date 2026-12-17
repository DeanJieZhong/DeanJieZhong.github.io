import type homeQuickLinks from '@/data/homeQuickLinks'
import { jieDots, jieOutline } from '@/data/homeNameOutlines'

type LinkId = (typeof homeQuickLinks)[number]['id']

function Motif({ id }: { id: LinkId }) {
  switch (id) {
    case 'research':
      return (
        <g fill="none" stroke="currentColor" strokeWidth="1.5">
          {Array.from({ length: 28 }, (_, i) => {
            const x = i * 13 - 16
            const y = (104 - 33 * Math.sin(i / 4)).toFixed(2)
            return (
              <ellipse
                key={i}
                rx="34"
                ry="72"
                transform={`translate(${x} ${y}) rotate(${i * 6 - 50})`}
              />
            )
          })}
        </g>
      )
    case 'materials':
      return (
        <g stroke="currentColor" strokeWidth="2" fill="var(--paper)">
          {Array.from({ length: 9 }, (_, i) => (
            <path key={i} d="M92 18H228V200H92Z" transform={`rotate(${(i - 4) * 9} 160 194)`} />
          ))}
          <g transform="rotate(36 160 194)" fill="currentColor">
            <path d="M108 38h12v12h-12zM126 38h12v12h-12zM144 38h12v12h-12zM162 38h12v12h-12z" />
            <path d="M108 68h104m-104 12h104m-104 12h68" />
          </g>
        </g>
      )
    case 'about':
      return (
        <g transform="translate(95 -2) scale(.13)">
          <path d={jieOutline} />
          <path fill="var(--color-primary-300)" d={jieDots.join(' ')} />
        </g>
      )
    case 'blog':
      return (
        <g transform="translate(70 11)">
          {[0, 94].map((x) => (
            <path key={x} transform={`translate(${x} 0)`} d="M0 114V55L40 0H82L50 55H80V114Z" />
          ))}
        </g>
      )
    case 'lego':
      return (
        <g fill="var(--paper)" stroke="currentColor" strokeWidth="2">
          <path d="M32 80 192 8l96 43v64l-160 72-96-43Z" />
          <path d="m32 80 96 43 160-72M128 123v64" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const x = 188 - 39 * (i % 4) + 60 * Math.floor(i / 4)
            const y = 16 + 17.5 * (i % 4) + 27 * Math.floor(i / 4)
            return (
              <g key={i} transform={`translate(${x} ${y})`}>
                <path d="M-17 0v12a17 8 0 0 0 34 0V0" />
                <ellipse rx="17" ry="8" />
              </g>
            )
          })}
        </g>
      )
    case 'contact':
      return (
        <g fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M52 22h216v116H52zM52 22l108 73 108-73M52 138l86-58m44 0 86 58" />
          <path d="M0 57h96M16 73h56M0 89h79" stroke="var(--paper)" strokeWidth="8" />
          <path d="M0 57h96M16 73h56M0 89h79" />
        </g>
      )
  }
}

export default function HomeLinkArt({ id }: { id: LinkId }) {
  return (
    <svg viewBox="0 0 320 148" fill="currentColor" aria-hidden="true">
      <Motif id={id} />
    </svg>
  )
}
