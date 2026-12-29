/** An answer that says why the server does not do it. The type makes a browser show the text, and not download it. */
export const refuse = (status: number, text: string) => new Response(text, { status, headers: { 'content-type': 'text/plain; charset=utf-8' } })
