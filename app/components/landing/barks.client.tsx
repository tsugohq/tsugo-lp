import { useBarks } from '@/lib/barks'

export default function Barks() {
  const count = useBarks()

  return (
    <>
      <b className="count">{count.toLocaleString('en')}</b>

      {count === 1 ? 'bark from you' : 'barks from you'}
    </>
  )
}
