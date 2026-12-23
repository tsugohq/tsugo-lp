import { useState } from 'react'

import { FIRST_HOUR, heightAt, LAST_HOUR, momentAt } from '@/lib/sea'

const WIDTH = 1200
const HEIGHT = 340

const xOf = (hour: number) => ((hour - FIRST_HOUR) / (LAST_HOUR - FIRST_HOUR)) * WIDTH
const yOf = (hour: number) => HEIGHT - 40 - heightAt(hour) * 135

const HOURS = Array.from({ length: 97 }, (_, i) => FIRST_HOUR + (i * (LAST_HOUR - FIRST_HOUR)) / 96)
const LINE = HOURS.map((hour, i) => `${i ? 'L' : 'M'}${xOf(hour).toFixed(1)} ${yOf(hour).toFixed(1)}`).join('')

function clock(hour: number) {
  const minutes = Math.round((hour % 1) * 60)

  return `${Math.floor(hour)}:${String(minutes).padStart(2, '0')}`
}

/** The curve of the sea. The person moves the hour with the pointer or with the arrows. */
export default function Day() {
  const [hour, setHour] = useState(7)
  const { height, wind, says } = momentAt(hour)

  const left = `${(xOf(hour) / WIDTH) * 100}%`
  const top = `${(yOf(hour) / HEIGHT) * 100}%`

  return (
    <div className="day">
      <output className="day-now" htmlFor="hour">
        <b>{clock(hour)}</b>

        <span>{`${height.toFixed(1)} m of swell, ${wind} km/h of wind`}</span>

        <strong>{says}</strong>
      </output>

      <div className="day-sea">
        <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none" aria-hidden="true">
          <path className="day-water" d={`${LINE}V${HEIGHT}H0Z`} />
          <path className="day-line" d={LINE} />
        </svg>

        <span className="day-sun" style={{ left, top }} />

        <input
          id="hour"
          type="range"
          min={FIRST_HOUR}
          max={LAST_HOUR}
          step={0.25}
          value={hour}
          aria-label="The hour of the day"
          aria-valuetext={clock(hour)}
          onChange={event => setHour(Number(event.target.value))}
        />
      </div>
    </div>
  )
}
