import type { ReactNode } from 'react'

import Counter from '@/components/counter.client'
import { Mark } from '@/components/logo'

const RESULTS = ['Hooks', 'The order of the hooks', 'Protect an area']

function Line({ className }: { className: string }) {
  return <span className={`block h-2 rounded-full bg-line ${className}`} />
}

/** The top of a browser window. */
function Window({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-t-xl border border-b-0 border-line bg-page ${className}`}>
      <div className="flex h-8 items-center gap-1.5 border-b border-line px-3">
        <span className="size-2 rounded-full bg-line" />
        <span className="size-2 rounded-full bg-line" />
        <span className="size-2 rounded-full bg-line" />
      </div>

      {children}
    </div>
  )
}

/** A page of gray lines, with one part that works. */
export function IslandDrawing() {
  return (
    <Window className="absolute inset-x-8 top-10 bottom-0">
      <div className="space-y-3 p-6">
        <Line className="w-2/3" />
        <Line className="w-full" />
        <Line className="w-5/6" />

        <div className="my-6 grid justify-items-center gap-3 rounded-lg border-2 border-ts py-6">
          <Counter start={3} />
        </div>

        <Line className="w-full" />
        <Line className="w-3/4" />
      </div>
    </Window>
  )
}

/** A documentation page, with the search open. */
export function DocsDrawing() {
  return (
    <Window className="absolute inset-x-8 top-10 bottom-0">
      <div className="grid h-full grid-cols-[4.5rem_1fr] opacity-60">
        <div className="space-y-3 border-r border-line p-3 pt-5">
          <Line className="w-full" />
          <Line className="w-3/4" />
          <Line className="w-full" />
          <Line className="w-1/2" />
          <Line className="w-5/6" />
        </div>

        <div className="space-y-3 p-5">
          <Line className="w-1/2" />
          <Line className="w-full" />
          <Line className="w-5/6" />
        </div>
      </div>

      <div className="absolute inset-x-6 top-18 rounded-lg border border-line bg-raise shadow-[0_16px_40px_#000]">
        <p className="flex items-center justify-between border-b border-line px-4 py-3">
          <span>hooks</span>

          <kbd className="rounded border border-line px-1.5 font-mono text-xs text-quiet">⌘K</kbd>
        </p>

        <ul className="p-2 text-[15px]">
          {RESULTS.map((result, i) => (
            <li key={result} className={`rounded-md px-2 py-1.5 ${i ? 'text-quiet' : 'bg-go text-white'}`}>{result}</li>
          ))}
        </ul>
      </div>
    </Window>
  )
}

/** A phone with the site between the other apps. */
export function PhoneDrawing() {
  const others = Array.from({ length: 12 }, (_, i) => i)

  return (
    <div className="absolute top-10 bottom-0 left-1/2 w-56 -translate-x-1/2 rounded-t-[2.25rem] border border-b-0 border-line bg-page px-5 pt-4">
      <span className="mx-auto block h-5 w-16 rounded-full bg-raise" />

      <ul className="mt-7 grid grid-cols-4 gap-x-3.5 gap-y-5">
        {others.map(i => (
          <li key={i} className="grid justify-items-center gap-1.5">
            {i === 5 ? <Mark className="w-full" /> : <span className="aspect-square w-full rounded-[28%] bg-raise" />}

            {i === 5 ? <span className="text-[10px] leading-2 font-medium">tsugo</span> : <Line className="h-1.5! w-3/4" />}
          </li>
        ))}
      </ul>
    </div>
  )
}
