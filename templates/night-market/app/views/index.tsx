import { Lanterns } from '@/components/lanterns'

const PROGRAM = [
  { time: '18:00', title: 'The lanterns go on', text: 'All 400 of them, together.' },
  { time: '19:00', title: 'Knife and fish', text: 'Chef Rie opens a tuna on the main table.' },
  { time: '20:30', title: 'Drums', text: 'The school group plays for 40 minutes.' },
  { time: '22:00', title: 'The quiet hour', text: 'No music. Tea, soup and old stories.' },
  { time: '00:00', title: 'Last noodles', text: 'All that is left costs 2 dollars.' },
]

const STALLS = ['Ramen', 'Grilled corn', 'Dumplings', 'Shaved ice', 'Old records', 'Goldfish', 'Paper masks', 'Hot chestnuts', 'Tiny plants', 'Takoyaki', 'Used books', 'Sweet potato']

export default function HomePage() {
  return (
    <>
      <title>Night Market, 6 March</title>
      <meta name="description" content="One night of food, lanterns and drums, below the old bridge. Free entry." />

      <main>
        <section className="poster">
          <Lanterns />

          <h1>Night Market</h1>

          <div className="facts">
            <p><b>Saturday, 6 March</b> From 18:00 until the noodles end</p>
            <p><b>Below the old bridge</b> Harbor Street, 12</p>
            <p><b>Free entry</b> Bring coins, and a coat</p>
          </div>
        </section>

        <section className="program">
          <h2>The night, hour by hour</h2>

          <ol>
            {PROGRAM.map(({ time, title, text }) => (
              <li key={time}>
                <time>{time}</time>

                <div>
                  <h3>{title}</h3>

                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="stalls">
          <h2>60 stalls. These are twelve.</h2>

          <ul>
            {STALLS.map(name => <li key={name}>{name}</li>)}
          </ul>
        </section>

        <section className="way">
          <h2>How to get there</h2>

          <div>
            <p><b>Train</b> Harbor station, exit 3. Then follow the lanterns for five minutes.</p>
            <p><b>Bicycle</b> There is space for 300 at the north side of the bridge.</p>
            <p><b>Car</b> Please do not. The street is closed from 16:00.</p>
          </div>
        </section>
      </main>

      <footer>Night Market is an example, made with tsugo.</footer>
    </>
  )
}
