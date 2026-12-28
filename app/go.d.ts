/** `with { type: 'text' }` gives the text of the file, so the page always shows the real code. */
declare module '*.go' {
  const text: string

  export default text
}
