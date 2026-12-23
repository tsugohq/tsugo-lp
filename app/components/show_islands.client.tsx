import { useEffect, useState } from 'react'

/** Draws a line around each island of the page. */
export default function ShowIslands() {
  const [isOn, setOn] = useState(false)

  useEffect(() => {
    document.documentElement.toggleAttribute('data-islands', isOn)
  }, [isOn])

  return (
    <button type="button" className="link cursor-pointer" aria-pressed={isOn} onClick={() => setOn(!isOn)}>
      {isOn ? 'Hide the islands' : 'Show the islands of this page'}
    </button>
  )
}
