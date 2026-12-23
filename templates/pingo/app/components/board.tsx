import { DAYS, SERVICES } from '@/lib/product'

/** Four services, with one bar for each of the last 60 days. */
export function Board() {
  return (
    <div className="bg-night text-white">
      <ul className="wide space-y-8 py-12 md:space-y-10 md:py-16">
        {SERVICES.map(({ name, time, bad }) => (
          <li key={name}>
            <p className="flex items-baseline justify-between text-xl font-semibold md:text-2xl">
              {name}

              <span className="text-base font-medium text-white/75">{time}</span>
            </p>

            <div className="mt-3 flex h-12 gap-[3px] md:h-16 md:gap-1.5" role="img" aria-label={`${bad.length} days with a problem in the last 60`}>
              {DAYS.map(day => {
                const isBad = (bad as number[]).includes(day)

                return <span key={day} className={`min-w-0 flex-1 rounded-sm ${isBad ? 'h-1/2 self-end bg-[#ff7a4d]' : 'bg-lime'} ${day < 30 ? 'max-md:hidden' : ''}`} />
              })}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
