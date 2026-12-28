import { type ReactNode, useEffect, useState } from 'react'

/** The dog of the counter jumps for each new ticket, from any person. */
export default function Keeper({ children }: { children: ReactNode }) {
  const [hops, setHops] = useState(0)

  useEffect(() => {
    const orders = document.getElementById('orders')
    const observer = new MutationObserver(records => records.some(({ addedNodes }) => addedNodes.length) && setHops(count => count + 1))

    if (orders) observer.observe(orders, { childList: true })

    return () => observer.disconnect()
  }, [])

  return <div className="keeper" data-hop={hops ? hops % 2 : undefined}>{children}</div>
}
