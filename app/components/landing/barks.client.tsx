import { useParty } from '@/lib/party_line'

/** "start" is the number from the server, until the WebSocket opens. */
export default function Barks({ start }: { start: number }) {
  const { isOpen, barks } = useParty()
  const count = isOpen ? barks : start

  return (
    <>
      <b className="count">{count.toLocaleString('en')}</b>

      {count === 1 ? 'bark since this server started' : 'barks since this server started'}
    </>
  )
}
