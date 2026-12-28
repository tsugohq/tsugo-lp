import { PeekingHead, Picture } from '@/components/dog'
import Barks from '@/components/landing/barks.client'
import Command from '@/components/landing/command.client'
import Pet from '@/components/landing/pet.client'

const BOX = '0 -10 400 224'

export function Hero({ barks }: { barks: number }) {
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
            <a className="big main" href="#shop">Open the shop</a>

            <Command />
          </div>
        </div>

        <div className="stage">
          <div className="side">
            <p>Press the dog. All the people on this page hear it.</p>
          </div>

          <div className="dogbox">
            <Pet className="pet">
              <Picture box={BOX} className="calm">
                <PeekingHead />
              </Picture>

              <Picture box={BOX} className="glad">
                <PeekingHead mood="glad" hasTongue />
              </Picture>
            </Pet>
          </div>

          <div className="side side-r">
            <Barks start={barks} />
          </div>
        </div>
      </div>
    </section>
  )
}
