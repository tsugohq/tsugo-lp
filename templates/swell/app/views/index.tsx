import Day from '@/components/day.client'
import { BEACHES } from '@/lib/sea'

const NOTES = [
  { title: 'One hour, not a table', text: 'Swell reads the waves, the wind and the tide, and gives you one hour to go.' },
  { title: 'Your beaches only', text: 'Choose up to five. The app learns the size and the wind that you like at each one.' },
  { title: 'A quiet alarm', text: 'It rings only on the days with good waves. On the other days, you sleep.' },
]

export default function HomePage() {
  return (
    <>
      <title>Swell: know the good hour</title>
      <meta name="description" content="Swell reads the sea, and tells you the one hour to surf today." />

      <header className="top">
        <a href="#top" className="brand">
          <svg viewBox="0 0 64 40" aria-hidden="true"><path d="M6 28C18 28 20 10 32 10S46 28 58 28" /></svg>

          Swell
        </a>

        <nav aria-label="Main">
          <a href="#how">How it works</a>
          <a href="#beaches">Beaches</a>
        </nav>

        <a href="#get" className="button">Get the app</a>
      </header>

      <main id="top">
        <section className="hero">
          <h1>Know the good hour.</h1>

          <p>The sea is good for one or two hours each day. Swell tells you which ones, the night before.</p>
        </section>

        <Day />

        <section id="how" className="notes">
          {NOTES.map(({ title, text }) => (
            <div key={title}>
              <h2>{title}</h2>

              <p>{text}</p>
            </div>
          ))}
        </section>

        <section id="beaches" className="beaches">
          <h2>Tomorrow morning</h2>

          <ul>
            {BEACHES.map(({ name, size, best }) => (
              <li key={name}>
                <b>{name}</b>

                <span>{size}</span>

                <span>{`Go at ${best}`}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="get" className="get">
          <h2>Set the alarm for the sea.</h2>

          <p>Free for one beach. 3 dollars a month for five.</p>

          <div>
            <a href="#get" className="button">Download for iPhone</a>
            <a href="#get" className="button">Download for Android</a>
          </div>
        </section>
      </main>

      <footer className="end">Swell is an example, made with tsugo.</footer>
    </>
  )
}
