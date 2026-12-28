import { Picture, SittingDog } from '@/components/dog'
import Pet from '@/components/landing/pet.client'
import Start from '@/components/landing/start.client'

export function End() {
  return (
    <section className="end">
      <div className="wide">
        <div className="end-text">
          <h2 className="h2">One command makes the app</h2>

          <p className="lead">Install tsugo one time. For each app, it writes the files, installs the packages and starts a Git repository.</p>

          <Start />
        </div>

        <Pet className="end-dog">
          <Picture box="-12 -12 440 412"><SittingDog /></Picture>
        </Pet>
      </div>
    </section>
  )
}
