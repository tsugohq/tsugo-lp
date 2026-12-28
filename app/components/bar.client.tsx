import { useEffect, useRef, useState, useSyncExternalStore } from 'react'

import { Icon } from '@/components/icon'
import { Word } from '@/components/logo'
import { Version } from '@/components/version'
import { useParty } from '@/lib/party_line'
import { LINKS } from '@/lib/site'
import { isSoundOn, onSoundChange, toggleSound } from '@/lib/sound'

/** How many dogs have space next to the number. */
const FACES = 3

type BarProps = {
  /** Only the first page has other people and sounds. */
  isLive?: boolean

  /** The one of the CLI on npm. */
  version?: string
}

/** Goes away when the person scrolls down, and comes back when they scroll up. It has a background only over the page. */
export default function Bar({ isLive = false, version }: BarProps) {
  const [isAway, setAway] = useState(false)
  const [isTop, setTop] = useState(true)
  const last = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const now = Math.max(0, window.scrollY)

      setTop(now < 24)

      if (Math.abs(now - last.current) < 8) return

      setAway(now > last.current && now > 240)
      last.current = now
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="bar" data-away={isAway} data-top={isTop}>
      <div className="bar-in">
        <a href="/" className="bar-home" aria-label="tsugo, the first page">
          <Word className="bar-word" />
        </a>

        <Version version={version} className="bar-version" />

        <nav aria-label="Main">
          {LINKS.map(({ title, href }) => <a key={href} href={href}>{title}</a>)}
        </nav>

        {isLive && <People />}

        {isLive && <SoundButton />}
      </div>
    </header>
  )
}

function People() {
  const { isOpen, count, people } = useParty()

  if (!isOpen) return <div className="people" />

  return (
    <div className="people">
      <span className="faces">
        {people.slice(-FACES).map(({ id, coat }) => <img key={id} src={`/dogs/${coat}.svg`} alt="" width="30" height="30" />)}
      </span>

      <span>
        {count === 1 ? 'Only you' : `${count} here`}

        <small>{count === 1 ? ' here' : ' now'}</small>
      </span>
    </div>
  )
}

function SoundButton() {
  const isOn = useSyncExternalStore(onSoundChange, isSoundOn, () => true)

  return (
    <button type="button" className="pill" aria-pressed={isOn} aria-label="Sound" onClick={toggleSound}>
      <Icon name={isOn ? 'soundOn' : 'soundOff'} />

      <span>{isOn ? 'Sound on' : 'Sound off'}</span>
    </button>
  )
}
