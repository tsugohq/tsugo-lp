import CopyCommand from '@/components/copy.client'
import { commandOf, TEMPLATES } from '@/lib/templates'

type TemplateListProps = {
  /** The command that copies each template. The first page has no space for it. */
  hasCommand?: boolean
}

export function TemplateList({ hasCommand = false }: TemplateListProps) {
  return (
    <ul className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
      {TEMPLATES.map(template => (
        <li key={template.id} className="flex min-w-0 flex-col">
          <a href={`/templates/${template.id}`} className="group block">
            <img
              src={`/previews/${template.id}.webp`}
              alt={`The first screen of ${template.name}`}
              width="1200"
              height="900"
              loading="lazy"
              className="w-full rounded-lg border border-line transition-colors group-hover:border-quiet motion-reduce:transition-none"
            />

            <h3 className="mt-5 text-xl font-semibold underline-offset-4 group-hover:underline">{template.name}</h3>
          </a>

          <p className="mt-1.5 max-w-[44ch] text-lg leading-relaxed text-quiet">{template.text}</p>

          <p className="mt-1.5 text-quiet">{template.uses}</p>

          {hasCommand && (
            <div className="mt-5 flex min-w-0">
              <CopyCommand command={commandOf(template)} />
            </div>
          )}
        </li>
      ))}
    </ul>
  )
}
