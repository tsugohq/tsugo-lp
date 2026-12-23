/** The services in the picture. "bad" has the days with a problem, from 0 (the oldest) to 59. */
export const SERVICES = [
  { name: 'Shop', time: '84 ms', bad: [] },
  { name: 'Payments', time: '121 ms', bad: [21, 22] },
  { name: 'Search', time: '43 ms', bad: [] },
  { name: 'Emails', time: '310 ms', bad: [8, 40] },
]

export const DAYS = Array.from({ length: 60 }, (_, day) => day)

/** The prices in dollars, for one month. */
export const PLANS = [
  { name: 'Solo', month: 0, text: 'For one project.', has: ['5 addresses', 'A check each 5 minutes', 'Email'] },
  { name: 'Team', month: 24, text: 'For a company with clients.', has: ['50 addresses', 'A check each 30 seconds', 'Email, Slack and phone calls', 'A public status page'] },
  { name: 'Fleet', month: 90, text: 'For many teams.', has: ['500 addresses', 'A check each 10 seconds', 'All of Team', 'A plan for who answers at night'] },
]

export const QUESTIONS = [
  { ask: 'What does Pingo check?', answer: 'Any address on the internet: a site, an API or a port. It opens the address from three countries, and looks at the answer.' },
  { ask: 'How do you prevent a false alarm?', answer: 'Two countries must see the same problem. One bad network does not wake you.' },
  { ask: 'Can I stop at any time?', answer: 'Yes. You keep the plan until the end of the month, and your data for one more month.' },
]
