import type { CSSProperties } from 'react'

import { Picture, SleepingDog, WalkingDog } from '@/components/dog'

/** The place of each star, in %. */
const STARS = [[8, 16], [21, 9], [38, 14], [52, 8], [63, 22], [88, 46], [72, 40], [94, 12], [46, 30]]

/** In the night the dog sleeps, because files need no server. In the day it works. */
export function Ship() {
  return (
    <section className="sky pinned" data-track="pin" style={{ '--long': 3 } as CSSProperties}>
      <div className="hold">
        {STARS.map(([x, y]) => <i key={x} className="star" style={{ left: `${x}%`, top: `${y}%` }} />)}

        <div className="orb moon" />
        <div className="orb sun" />
        <div className="hill" />

        <div className="wide">
          <h2 className="h2">One line decides what you ship</h2>

          <p className="mono setting">
            output: &apos;<span className="cut w-static">static</span><span className="cut w-server">server</span>&apos;
          </p>

          <div className="outs">
            <div className="out-a">
              <h3>A folder of files</h3>

              <p>For Cloudflare, or any server of files. The sitemap, robots.txt and the 404 page are included.</p>
            </div>

            <div className="out-b">
              <h3>One executable</h3>

              <p>For a small Docker image with no node_modules. Our example, with Postgres and Go, uses 40 MB of memory.</p>
            </div>
          </div>
        </div>

        <div className="zz">
          <Picture box="-12 0 420 266"><SleepingDog /></Picture>
        </div>

        <div className="walk">
          <Picture box="-10 -10 476 340"><WalkingDog /></Picture>
        </div>
      </div>
    </section>
  )
}
