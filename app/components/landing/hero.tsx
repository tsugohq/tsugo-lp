import { PeekingHead, Picture } from '@/components/dog'
import { Icon } from '@/components/icon'
import Barks from '@/components/landing/barks.client'
import Command from '@/components/landing/command.client'
import Pet from '@/components/landing/pet.client'

const BOX = '0 -10 400 224'

export function Hero() {
  return (
    <section className="hero" data-track="hero">
      <div className="wide">
        <div className="hero-text">
          <h1>The web framework for TypeScript and Go</h1>

          <p className="lead">
            Write the pages in React, and each action in the language you want. This page is a tsugo app, and each part
            of it works. Press things.
          </p>

          <div className="acts">
            <Command />

            <a className="langs" href="#types" aria-label="TypeScript and Go: see how they work together">
              <span className="lang-ts">
                <img src="/logos/typescript.svg" alt="" width={54} height={54} />
              </span>

              <Icon name="plus" />

              <span className="lang-go">
                <img src="/logos/go.svg" alt="" width={42} height={16} />
              </span>
            </a>
          </div>
        </div>

        <div className="stage">
          <div className="side">
            <p>Press the dog. You hear it, and the others see your small dog bark.</p>
          </div>

          <div className="dogbox">
            <Pet className="pet" ask="Press me, please">
              <Picture box={BOX} className="calm">
                <PeekingHead />
              </Picture>

              <Picture box={BOX} className="glad">
                <PeekingHead mood="glad" hasTongue />
              </Picture>
            </Pet>
          </div>

          <div className="side side-r">
            <Barks />
          </div>
        </div>
      </div>
    </section>
  )
}
