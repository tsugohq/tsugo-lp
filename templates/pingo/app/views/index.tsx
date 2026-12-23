import { Board } from '@/components/board'
import Plans from '@/components/plans.client'
import { QUESTIONS } from '@/lib/product'

const TITLE = 'max-w-[18ch] text-4xl leading-[1.05] font-semibold tracking-[-0.035em] text-balance md:text-6xl'

const STEPS = [
  { time: '03:12:04', text: 'Payments does not answer from Tokyo.' },
  { time: '03:12:09', text: 'Berlin sees the same problem. It is real.' },
  { time: '03:12:11', text: 'Pingo calls Ana, because this is her week.' },
  { time: '03:19:40', text: 'Payments is back. The status page says so.' },
]

export default function HomePage() {
  return (
    <>
      <title>Pingo: know it before your clients do</title>
      <meta name="description" content="Pingo checks your sites and calls the correct person when one stops." />

      <header className="sticky top-0 z-10 bg-white/90 pt-[env(safe-area-inset-top)] backdrop-blur">
        <div className="wide flex h-18 items-center justify-between">
          <a href="#top" className="flex items-center gap-2.5 text-2xl font-bold tracking-tight">
            <span className="grid size-7 place-items-center rounded-full bg-leaf"><span className="size-2.5 rounded-full bg-lime" /></span>

            Pingo
          </a>

          <nav className="flex items-center gap-7 font-medium" aria-label="Main">
            <a href="#night" className="hidden hover:underline md:inline">How it works</a>
            <a href="#prices" className="hidden hover:underline md:inline">Prices</a>
            <a href="#prices" className="inline-flex min-h-11 items-center rounded-full bg-night px-5 font-semibold text-white hover:bg-leaf">Start free</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="wide grid gap-6 pt-14 pb-14 md:pt-20 lg:grid-cols-[1fr_24rem] lg:items-end">
          <h1 className="text-6xl leading-[0.94] font-semibold tracking-[-0.05em] text-balance md:text-8xl">Know it before your clients do</h1>

          <p className="text-xl leading-relaxed text-night/80">Pingo opens your sites all day and all night. When one stops, it calls the correct person.</p>
        </section>

        <Board />

        <section id="night" className="wide grid gap-10 py-20 md:py-28 lg:grid-cols-2 lg:gap-20">
          <h2 className={TITLE}>One bad night, in seven minutes</h2>

          <ol className="space-y-6">
            {STEPS.map(({ time, text }) => (
              <li key={time} className="grid gap-x-6 sm:grid-cols-[6rem_1fr]">
                <time className="text-lg font-semibold text-leaf tabular-nums">{time}</time>

                <p className="text-xl leading-snug">{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="prices" className="wide pb-20 md:pb-28">
          <h2 className={TITLE}>A price that you can say out loud</h2>

          <Plans />
        </section>

        <section className="bg-mist">
          <div className="wide grid gap-10 py-20 md:py-28 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
            <h2 className={TITLE}>Before you ask</h2>

            <div>
              {QUESTIONS.map(({ ask, answer }) => (
                <details key={ask} className="border-t border-night/20 py-5 last:border-b">
                  <summary className="cursor-pointer text-xl font-semibold">{ask}</summary>

                  <p className="mt-3 max-w-[60ch] text-lg leading-relaxed text-night/80">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="wide py-10 pb-[calc(2.5rem+env(safe-area-inset-bottom))] text-night/70">Pingo is an example, made with tsugo.</footer>
    </>
  )
}
