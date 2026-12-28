import { type SubmitEvent, useState } from 'react'

import { Tones } from '@/components/code'
import { Editor, type Language, Rows } from '@/components/editor'

type Message = { from: string; text: string }
type Sample = { file: string; before: string[]; hot: string; after: string[] }

const LANGUAGES: Language[] = ['TypeScript', 'Go']
const PEOPLE = ['Ana', 'Leo']

/** The two languages do the same. join, sendAll and leave keep the list of the people. */
const SAMPLES: Record<Language, Sample> = {
  TypeScript: {
    file: 'ws.ts',

    before: [
      'export default function ws({ user }: Action & Signed) {',
      '  return socket(connection => {',
      '    join(connection)',
      '',
      '    return {',
    ],

    hot: '      message: text => sendAll(`${user.name}: ${text}`),',
    after: ['      close: () => leave(connection),', '    }', '  })', '}'],
  },

  Go: {
    file: 'ws.go',

    before: [
      'func Ws(c *tsugo.Ctx[User], _ tsugo.None) (*tsugo.Socket, error) {',
      '\tname := c.Values.User.Name',
      '',
      '\treturn tsugo.NewSocket(func(conn *tsugo.Connection) tsugo.Handlers {',
      '\t\tjoin(conn)',
      '',
      '\t\treturn tsugo.Handlers{',
      '\t\t\tMessage: func(message tsugo.Message) error {',
    ],

    hot: '\t\t\t\treturn sendAll(name + ": " + message.Text)',
    after: ['\t\t\t},', '\t\t\tClose: func() { leave(conn) },', '\t\t}', '\t}), nil', '}'],
  },
}

type PersonProps = { name: string; messages: Message[]; onSend: (text: string) => void }

/** The window of one person. Their own messages are on the right. */
function Person({ name, messages, onSend }: PersonProps) {
  function send(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()

    const form = event.currentTarget
    const text = String(new FormData(form).get('text')).trim()

    if (text) onSend(text)

    form.reset()
  }

  return (
    <section className="room-window" aria-label={`The window of ${name}`}>
      <h3 className="room-name">{name}</h3>

      <ol className="room-messages" aria-live="polite">
        {messages.map(({ from, text }, i) => (
          <li key={i} className={from === name ? 'room-own' : undefined}>
            {from !== name && <span className="sr-only">{`${from}: `}</span>}

            {text}
          </li>
        )).reverse()}
      </ol>

      <form onSubmit={send} className="room-form">
        <input name="text" aria-label={`Write as ${name}`} placeholder={`Write as ${name}`} autoComplete="off" maxLength={80} />

        <button>Send</button>
      </form>
    </section>
  )
}

/** The person writes in one window, and the other one shows it. The line of the action that sends it lights up. */
export default function RoomDemo() {
  const [language, setLanguage] = useState<Language>('TypeScript')
  const [messages, setMessages] = useState<Message[]>([{ from: 'Ana', text: 'The build is ready' }, { from: 'Leo', text: 'Deploy it' }])

  const { file, before, hot, after } = SAMPLES[language]
  const isNew = messages.length > 2

  const choice = (
    <span className="room-languages" role="group" aria-label="Language of the action">
      {LANGUAGES.map(item => (
        <button key={item} type="button" aria-pressed={item === language} onClick={() => setLanguage(item)}>{item}</button>
      ))}
    </span>
  )

  return (
    <div className="room">
      <Editor file={<><span className="max-sm:hidden">app/actions/</span>{`room/${file}`}</>} language={language} side={choice} className="room-code">
        <Rows lines={before} from={1} />

        <span key={messages.length} className={`types-row types-hot ${isNew ? 'room-flash' : ''}`} data-line={before.length + 1}>
          <Tones text={hot} />
        </span>

        <Rows lines={after} from={before.length + 2} />
      </Editor>

      <div className="room-people">
        {PEOPLE.map(name => (
          <Person key={name} name={name} messages={messages} onSend={text => setMessages(all => [...all, { from: name, text }])} />
        ))}
      </div>
    </div>
  )
}
