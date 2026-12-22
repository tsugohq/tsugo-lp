/** The mark: a T that goes into its base, as a wood joint. The T takes the color of the text. */
export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="112 112 288 288" className={className} aria-hidden="true">
      <path fill="currentColor" d="M112 112h288v88h-88v72h-112v-72h-88z" />

      <path fill="#fff" d="M112 224h64v72h160v-72h64v176H112z" />
    </svg>
  )
}
