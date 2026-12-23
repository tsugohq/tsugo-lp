import { useState } from 'react'

import { PLANS } from '@/lib/product'

const PERIODS = ['Month', 'Year'] as const

/** The prices. A year costs ten months. */
export default function Plans() {
  const [period, setPeriod] = useState<(typeof PERIODS)[number]>('Month')
  const isYear = period === 'Year'

  return (
    <>
      <div className="mt-8 inline-flex rounded-full bg-mist p-1" role="group" aria-label="Pay each">
        {PERIODS.map(name => (
          <button
            key={name}
            type="button"
            className="min-h-11 cursor-pointer rounded-full px-5 font-semibold aria-pressed:bg-night aria-pressed:text-white"
            aria-pressed={name === period}
            onClick={() => setPeriod(name)}
          >
            {name === 'Year' ? 'Year, 2 months free' : name}
          </button>
        ))}
      </div>

      <ul className="mt-10 grid gap-y-10 lg:grid-cols-3">
        {PLANS.map(({ name, month, text, has }) => (
          <li key={name} className="border-t-4 border-night pt-6 lg:pr-10">
            <h3 className="text-2xl font-semibold tracking-tight">{name}</h3>

            <p className="mt-4 text-6xl font-semibold tracking-tighter tabular-nums">{`$${isYear ? month * 10 : month}`}</p>

            <p className="mt-1 text-night/70">{isYear ? 'each year' : 'each month'}</p>

            <p className="mt-5 text-lg font-medium">{text}</p>

            <ul className="mt-3 space-y-1.5 text-lg text-night/80">
              {has.map(item => <li key={item}>{item}</li>)}
            </ul>

            <a href="#top" className="mt-6 inline-flex min-h-12 items-center rounded-full bg-leaf px-6 font-semibold text-white hover:bg-night">{`Start with ${name}`}</a>
          </li>
        ))}
      </ul>
    </>
  )
}
