'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { motionComparison } from '@/data/kinetixData'

export default function KinetixMotionComparison() {
  const [playing, setPlaying] = useState<boolean | null>(null)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setPlaying(!preference.matches)
    update()
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [])

  return (
    <figure id="protein-motion" className="my-8 scroll-mt-28">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <strong className="font-semibold text-gray-950">{motionComparison.title}</strong>
        <button
          type="button"
          className="text-primary-500 cursor-pointer text-sm underline underline-offset-4"
          onClick={() => setPlaying(!playing)}
          aria-controls="motion-models"
        >
          {playing === false ? 'Play animations' : 'Show stills'}
        </button>
        <span className="w-full text-sm leading-6 text-gray-600">{motionComparison.legend}</span>
      </figcaption>
      <div id="motion-models" className="mt-6 grid gap-8 md:grid-cols-3 md:gap-6">
        {motionComparison.panels.map((panel) => {
          const path = `/static/images/research/kinetix/${panel.name}`
          return (
            <figure key={panel.name} className="min-w-0">
              <picture className="flex items-center justify-center md:aspect-[5/4]">
                {playing === null && (
                  <source media="(prefers-reduced-motion: reduce)" srcSet={`${path}.png`} />
                )}
                <Image
                  src={`${path}.${playing === false ? 'png' : 'gif'}`}
                  alt={panel.alt}
                  width={panel.width}
                  height={panel.height}
                  unoptimized
                  className="max-h-60 w-full object-contain md:h-full"
                />
              </picture>
              <figcaption className="mt-4 text-sm leading-6 text-gray-700">
                <strong className="mb-1 block text-base font-semibold text-gray-950">
                  {panel.title}
                </strong>
                {panel.text}
              </figcaption>
            </figure>
          )
        })}
      </div>
    </figure>
  )
}
