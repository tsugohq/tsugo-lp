/** The code that the first page shows. */

export const GO = `type Output struct {
    Total int \`json:"total"\`
}

func Report(c *tsugo.Ctx[User], in Input) (Output, error) {
    total, err := sum(c, in.Month)

    return Output{Total: total}, err
}`

export const TSX = `const load = async () => {
  const res = await http.get('/report', { query })

  if (res.ok) {
    setTotal(res.data.total)
  }
}`

export const COOKIE = `const last = cookies.encrypted.get<Memory>('paint')

cookies.permanent.encrypted.set('paint', {
  paint: nextPaint(last?.paint),
  visits: (last?.visits ?? 0) + 1,
})`

export const SHELF = `<turbo-frame id="shelf">
  {GOODS.map(good => (
    <a key={good.id} href={\`/shop/\${good.id}\`}>{good.name}</a>
  ))}
</turbo-frame>`

export const COUNTER = `<turbo-channel name="counter" />

<ul id="orders">
  {orders.map(order => <Ticket key={order.id} order={order} />)}
</ul>`

export const CREATE = `export default function create({ input }: Action<typeof schema>) {
  const { order } = createOrder(input.good)

  Turbo.broadcast(
    'counter',

    <turbo-stream action="append" target="orders">
      <template><Ticket order={order} /></template>
    </turbo-stream>,
  )

  return redirect(\`/orders/\${order.id}\`, 303)
}`

export const BEAT_TS = `const band = new Set<Connection>()

export default function beat() {
  return socket(connection => {
    band.add(connection)

    return {
      message(pad) {
        for (const one of band) one.send(pad)
      },

      close: () => band.delete(connection),
    }
  })
}`

export const BEAT_GO = `var band sync.Map

func Beat(c *tsugo.Ctx[tsugo.None], _ tsugo.None) (*tsugo.Socket, error) {
    return tsugo.NewSocket(func(conn *tsugo.Connection) tsugo.Handlers {
        band.Store(conn, true)

        return tsugo.Handlers{
            Message: func(pad tsugo.Message) error {
                for one := range band.Range {
                    _ = one.(*tsugo.Connection).Send(pad)
                }

                return nil
            },

            Close: func() { band.Delete(conn) },
        }
    }), nil
}`
