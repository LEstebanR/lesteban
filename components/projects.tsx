'use client'

import { getClientDictionary } from '@/app/[lang]/dictionaries/client'
import { useLang } from '@/hooks/use-lang'

import { ProjectCard } from '@/components/cards/project-card'
import { SectionHeading } from '@/components/section-heading'
import { Link } from '@/components/ui/link'

import { FEATURED_PROJECTS } from '@/lib/data'

export function Projects() {
  const lang = useLang()
  const dictionary = getClientDictionary(lang)
  return (
    <section className="flex flex-col gap-8">
      <SectionHeading>{dictionary['projects']}</SectionHeading>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {FEATURED_PROJECTS.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
      <div className="text-ink-dim self-start text-sm">
        <Link href={`/${lang}/projects`} target="_self">
          {dictionary['all-projects']}
        </Link>
      </div>
    </section>
  )
}
