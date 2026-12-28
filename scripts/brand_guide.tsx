/** The pages of tsugo-brand.pdf. */
import type { CSSProperties, ReactNode } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

import { Head, HeadPicture, ListeningDog, Paws, PeekingHead, Picture, SittingDog, SleepingDog, WalkingDog } from '@/components/dog'
import { Logo, Word } from '@/components/logo'
import { FURS, TSUGO } from '@/lib/coats'
import type { Paint } from '@/models/paint'
import { FONTS, PALETTES } from '@scripts/drawing'

export const GUIDE_SIZE = { width: 1600, height: 900 }

const CSS = `
${FONTS}

@page { size: 1600px 900px; margin: 0 }

* { box-sizing: border-box }

body { margin: 0; font: 500 23px/1.45 Tight; -webkit-print-color-adjust: exact }

/* page */
.page { position: relative; width: 1600px; height: 900px; padding: 84px 96px; overflow: hidden; break-after: page; background: var(--bg); color: var(--ink) }
.page:last-child { break-after: auto }

h1, h2, h3, p { margin: 0 }
h1 { font-size: 150px; line-height: .95; letter-spacing: -.05em }
h2 { font-size: 74px; line-height: 1; letter-spacing: -.045em }
h3 { font-size: 27px; line-height: 1.25; letter-spacing: -.02em }

svg { display: block; width: 100%; height: auto; overflow: visible }
code { font: 500 .86em Mono }

.lead { max-width: 30ch; margin-top: 22px; font-size: 27px; line-height: 1.4 }
.wide { max-width: 52ch }

/* grids */
.cols { display: grid; gap: 32px; margin-top: 52px }
.two { grid-template-columns: 1fr 1fr }
.three { grid-template-columns: repeat(3, 1fr) }
.four { grid-template-columns: repeat(4, 1fr) }
.five { grid-template-columns: repeat(5, 1fr) }

.split { display: grid; grid-template-columns: 1fr 1.25fr; gap: 80px; height: 100% }
.middle { align-self: center }

/* a box with a drawing, and its text below. A page with one row has tall boxes. */
.box { display: grid; place-items: center; height: var(--tall, 236px); border-radius: 26px; background: var(--box, #fff); color: var(--box-ink, #1d1822) }
.box + h3 { margin-top: 18px }
.box ~ p { margin-top: 4px; font-size: 20px; line-height: 1.4 }

/* colors */
.paint { display: flex; flex-direction: column; padding: 34px; border-radius: 30px; background: var(--bg); color: var(--ink); height: 560px }
.paint .dog { width: 176px; margin: 22px auto auto }
.swatches { display: grid; grid-template-columns: 1fr 1fr; gap: 12px 18px }
.swatch { display: flex; align-items: center; gap: 12px; font-size: 18px; line-height: 1.25 }
.swatch i { flex: none; width: 44px; height: 44px; border-radius: 50%; border: 2px solid var(--ink) }
.swatch code { display: block; font-size: 16px }

/* space around the logo */
.space { position: relative; padding: 62px; border: 2px dashed currentColor }

/* the wrong ones */
.wrong { position: relative }
.wrong::after { content: ''; position: absolute; right: 18px; top: 18px; width: 30px; height: 30px; background: linear-gradient(45deg, transparent 44%, #c8102e 44% 56%, transparent 56%), linear-gradient(-45deg, transparent 44%, #c8102e 44% 56%, transparent 56%) }

/* files */
table { width: 100%; margin-top: 64px; border-collapse: collapse; font-size: 23px }
td { padding: 22px 0; border-top: 2px solid var(--line); vertical-align: top }
td:first-child { width: 33% }
`

const TALL = { '--tall': '390px' } as CSSProperties

type PageProps = { paint: Paint; children: ReactNode; background?: string; color?: string }

const varsOf = (paint: Paint) => Object.fromEntries(Object.entries(PALETTES[paint]).map(([name, color]) => [`--${name}`, color])) as CSSProperties

function Page({ paint, background, color, children }: PageProps) {
  return <section className="page" style={{ ...varsOf(paint), background, color }}>{children}</section>
}

type BoxProps = { title: string; text?: string; width: number; background?: string; color?: string; isWrong?: boolean; children: ReactNode }

function Box({ title, text, width, background, color, isWrong, children }: BoxProps) {
  const colors = { '--box': background, '--box-ink': color } as CSSProperties

  return (
    <div>
      <div className={isWrong ? 'box wrong' : 'box'} style={colors}>
        <div style={{ width }}>{children}</div>
      </div>

      <h3>{title}</h3>

      {text && <p>{text}</p>}
    </div>
  )
}

function Cover() {
  return (
    <Page paint="yellow">
      <div style={{ width: 330 }}><Word /></div>

      <div style={{ position: 'absolute', right: 70, bottom: 0, width: 760, height: 686, overflow: 'hidden' }}>
        <Picture box="-12 -12 440 412"><SittingDog /></Picture>
      </div>

      <h1 style={{ position: 'absolute', left: 90, bottom: 84 }}>The brand<br />of tsugo</h1>
    </Page>
  )
}

function Name() {
  return (
    <Page paint="green">
      <div className="split">
        <div className="middle">
          <h2>The name is tsugo, always in lower case</h2>

          <p className="lead">Also at the start of a sentence, in a title and in the name of a talk.</p>
        </div>

        <div className="middle">
          <div style={{ width: 520, marginBottom: 34 }}><Word /></div>

          <p className="lead wide">
            It has TypeScript (ts) and Go (go) in it. In Japanese, 都合 (tsugō) means convenience. Say “tsoo-go”.
          </p>

          <p className="lead wide">Write tsugo. Do not write Tsugo, TSUGO, TsuGo or tsugo.js.</p>
        </div>
      </div>
    </Page>
  )
}

function Logos() {
  return (
    <Page paint="yellow" background={PALETTES.yellow.one}>
      <h2>Three forms of the logo</h2>

      <div className="cols three" style={TALL}>
        <Box width={350} title="The dog and the word" text="The first choice: a README, a slide, a page about tsugo."><Logo /></Box>
        <Box width={270} title="The word" text="Where the dog is already near, as in the menu of the site."><Word /></Box>

        <Box width={170} title="The icon" text="In a small square: an app, a tab or an avatar.">
          <Icon paint="yellow" />
        </Box>
      </div>

      <p className="lead wide" style={{ maxWidth: '64ch' }}>
        The dog can stand beside the word. It is never one of its letters.
      </p>
    </Page>
  )
}

const Icon = ({ paint }: { paint: Paint }) => (
  <svg viewBox="0 0 100 100">
    <rect width="100" height="100" rx="24" fill={PALETTES[paint].bg} />

    <g transform="translate(10 11) scale(.8)"><Head line={3} /></g>
  </svg>
)

function Space() {
  return (
    <Page paint="yellow" background="#fff">
      <div className="split">
        <div className="middle">
          <h2>Give it space</h2>

          <p className="lead">On each side, keep the height of the letter “o” empty. No text and no other logo goes there.</p>
        </div>

        <div className="middle">
          <div className="space" style={{ width: 640 }}><Logo /></div>

          <div style={{ display: 'flex', alignItems: 'end', gap: 70, marginTop: 64 }}>
            <Smallest width={96} text="Logo, 96 px"><Logo /></Smallest>
            <Smallest width={56} text="Word, 56 px"><Word /></Smallest>
            <Smallest width={16} text="Icon, 16 px"><Icon paint="yellow" /></Smallest>
          </div>

          <p style={{ marginTop: 18 }}>These are the smallest widths.</p>
        </div>
      </div>
    </Page>
  )
}

function Smallest({ width, text, children }: { width: number; text: string; children: ReactNode }) {
  return (
    <div>
      <div style={{ width }}>{children}</div>

      <p style={{ marginTop: 14, fontSize: 20 }}>{text}</p>
    </div>
  )
}

function Backgrounds() {
  const { yellow, green, black } = PALETTES

  return (
    <Page paint="yellow" background={yellow.one}>
      <h2>Dark word on light, light word on dark</h2>

      <div className="cols four" style={TALL}>
        <Box width={250} background={yellow.bg} color={yellow.ink} title="On yellow" text="logo.svg"><Logo /></Box>
        <Box width={250} background="#fff" color={yellow.ink} title="On white" text="logo.svg"><Logo /></Box>
        <Box width={250} background={green.bg} color="#fff" title="On green" text="logo-light.svg"><Logo /></Box>
        <Box width={250} background={black.bg} color="#fff" title="On black" text="logo-light.svg"><Logo /></Box>
      </div>

      <p className="lead" style={{ maxWidth: '60ch' }}>
        The dog has the same colors on all of them. Its white line keeps it clear on black, so do not remove the line.
      </p>
    </Page>
  )
}

const ROLES = [
  { name: 'bg', title: 'Page' },
  { name: 'ink', title: 'Text' },
  { name: 'btn', title: 'Button' },
  { name: 'panel', title: 'Code' },
  { name: 'one', title: 'Section' },
  { name: 'band', title: 'Section' },
]

function Colors() {
  return (
    <Page paint="yellow" background="#fff">
      <h2>Three paints</h2>

      <p className="lead wide">Use one paint for one piece. Yellow is the first choice, also for the icon.</p>

      <div className="cols three" style={{ marginTop: 36 }}>
        {(['yellow', 'green', 'black'] as const).map(paint => (
          <div key={paint} className="paint" style={varsOf(paint)}>
            <h3 style={{ fontSize: 34 }}>{paint[0]!.toUpperCase() + paint.slice(1)}</h3>

            <div className="dog"><HeadPicture /></div>

            <div className="swatches">
              {ROLES.map(({ name, title }) => (
                <div key={name} className="swatch">
                  <i style={{ background: PALETTES[paint][name] }} />

                  <span>{title}<code>{PALETTES[paint][name]}</code></span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Page>
  )
}

function Poses() {
  return (
    <Page paint="green" background={PALETTES.green.one} color={PALETTES.green['one-ink']}>
      <h2>The dog does what the text says</h2>

      <div className="cols three" style={{ marginTop: 34, gap: '22px 32px' }}>
        <Pose name="peeking" text="Says hello, on the edge of a section" width={250}>
          <Picture box="0 -10 400 260"><PeekingHead /><Paws /></Picture>
        </Pose>

        <Pose name="sitting" text="The complete dog, for a cover or an end" width={206}>
          <Picture box="-12 -12 440 412"><SittingDog /></Picture>
        </Pose>

        <Pose name="walking" text="Something runs: a server, a build" width={250}>
          <Picture box="-10 -10 476 340"><WalkingDog /></Picture>
        </Pose>

        <Pose name="sleeping" text="Nothing to do: static files, an empty list" width={270}>
          <Picture box="-12 0 420 266"><SleepingDog /></Picture>
        </Pose>

        <Pose name="listening" text="Sound, music and live things" width={196}>
          <div style={{ '--pop': PALETTES.green.pop } as CSSProperties}><Picture box="-14 -20 128 120"><ListeningDog /></Picture></div>
        </Pose>

        <Pose name="sad" text="An error. Always say how to correct it" width={186}>
          <HeadPicture mood="sad" />
        </Pose>
      </div>
    </Page>
  )
}

function Pose({ name, text, width, children }: { name: string; text: string; width: number; children: ReactNode }) {
  return (
    <div>
      <div className="box"><div style={{ width }}>{children}</div></div>

      <h3>{name}</h3>

      <p>{text}</p>
    </div>
  )
}

const COATS = [
  { name: 'tsugo', fur: TSUGO, text: 'The mascot, and the only one in the logo' },
  { name: 'sesame', fur: FURS.sesame, text: 'A friend' },
  { name: 'sakura', fur: FURS.sakura, text: 'A friend' },
  { name: 'cream', fur: FURS.cream, text: 'A friend' },
  { name: 'red', fur: FURS.red, text: 'A friend' },
]

function Coats() {
  return (
    <Page paint="black">
      <h2>One tsugo, and its friends</h2>

      <p className="lead wide">Black and tan is tsugo. The other coats are other people: visitors, a team, the players of a game.</p>

      <div className="cols five" style={{ marginTop: 96 }}>
        {COATS.map(({ name, fur, text }) => (
          <div key={name}>
            <Picture box="-12 -12 440 412"><SittingDog fur={fur} /></Picture>

            <h3 style={{ marginTop: 26 }}>{name}</h3>

            <p style={{ marginTop: 4, fontSize: 20 }}>{text}</p>

            <p style={{ marginTop: 8 }}><code>{fur.main}</code></p>
          </div>
        ))}
      </div>
    </Page>
  )
}

function Type() {
  return (
    <Page paint="yellow">
      <div className="split" style={{ gridTemplateColumns: '1.15fr 1fr' }}>
        <div className="middle">
          <h1 style={{ fontSize: 142 }}>Inter Tight</h1>

          <p className="lead wide">
            For titles and text. Titles are bold (700), with the letters close (-0.05 em) and the lines close (1.0). Text is
            medium (500), with a line height of 1.45. The word in the logo is extra bold (800).
          </p>
        </div>

        <div className="middle" style={{ padding: 44, borderRadius: 30, background: PALETTES.yellow.panel, color: PALETTES.yellow.code }}>
          <p style={{ font: '500 50px/1.2 Mono', letterSpacing: '-.04em' }}>JetBrains Mono</p>

          <p style={{ margin: '20px 0 34px' }}>For code, commands and file names.</p>

          <p style={{ font: '500 24px/1.7 Mono' }}>
            <span style={{ color: PALETTES.yellow.kw }}>npm</span> i -g @tsugo/cli<br />
            <span style={{ color: PALETTES.yellow.kw }}>tsugo</span> new my-app
          </p>
        </div>
      </div>
    </Page>
  )
}

function Wrong() {
  const { yellow, green } = PALETTES

  return (
    <Page paint="yellow" background="#fff" color={yellow.ink}>
      <h2>Please do not</h2>

      <div className="cols three" style={{ marginTop: 34, gap: '26px 32px' }}>
        <Box isWrong width={300} background={yellow.one} title="Stretch it">
          <div style={{ height: 78, display: 'grid', alignItems: 'center' }}><div style={{ transform: 'scale(1.12, .62)' }}><Logo /></div></div>
        </Box>

        <Box isWrong width={290} background={yellow.one} color="#2c3be0" title="Give the word another color"><Logo /></Box>

        <Box isWrong width={290} background={green.panel} color={yellow.ink} title="Put the dark word on a dark color"><Logo /></Box>

        <Box isWrong width={190} background={PALETTES.black.bg} title="Remove the white line of the dog">
          <Picture box="-6 -5 112 106"><Head /></Picture>
        </Box>

        <Box isWrong width={330} background={yellow.one} title="Use the dog as a letter">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 104, fontWeight: 800, letterSpacing: '-.06em', lineHeight: 1 }}>
            tsug<span style={{ width: 82, marginLeft: 6 }}><HeadPicture /></span>
          </div>
        </Box>

        <Box isWrong width={290} background={yellow.one} title="Rotate it"><div style={{ rotate: '-14deg' }}><Logo /></div></Box>
      </div>
    </Page>
  )
}

const FILES = [
  { path: 'logo/', text: 'The logo and the word, dark and light. SVG, and PNG with no background' },
  { path: 'icon/', text: 'The icon in yellow, green and black. SVG, and PNG of 1024 px' },
  { path: 'dog/<coat>/', text: 'Each pose of the dog, in five coats. SVG, and PNG with no background' },
  { path: 'social/', text: 'A share image of 1200 × 630 and an avatar of 1024 px, in the three paints' },
  { path: 'colors.css', text: 'The colors, as CSS variables' },
]

function Files() {
  return (
    <Page paint="green">
      <h2>The files</h2>

      <p className="lead wide">All of them are in the folder <code>brand</code> of github.com/tsugohq/tsugo.</p>

      <table>
        <tbody>
          {FILES.map(({ path, text }) => <tr key={path}><td><code>{path}</code></td><td>{text}</td></tr>)}
        </tbody>
      </table>

      <p className="lead wide" style={{ marginTop: 30, maxWidth: '74ch', fontSize: 23 }}>
        Use SVG if you can. The fonts are free: Inter Tight and JetBrains Mono are on Google Fonts, with the SIL Open Font License.
      </p>

      <div style={{ position: 'absolute', right: 90, top: 60, width: 250 }}>
        <Picture box="-12 0 420 266"><SleepingDog /></Picture>
      </div>
    </Page>
  )
}

export const guidePage = () => `<!doctype html><html lang="en"><title>The brand of tsugo</title><style>${CSS}</style>${renderToStaticMarkup(
  <>
    <Cover />
    <Name />
    <Logos />
    <Space />
    <Backgrounds />
    <Colors />
    <Poses />
    <Coats />
    <Type />
    <Wrong />
    <Files />
  </>,
)}</html>`
