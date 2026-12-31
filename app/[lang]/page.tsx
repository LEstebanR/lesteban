'use client'

import { useLang } from '@/hooks/use-lang'

import { Apps } from '@/components/apps'
import { Contact } from '@/components/contact'
import { Experience } from '@/components/experience'
import { Hero } from '@/components/hero'
import { Projects } from '@/components/projects'
import { ScrollTelemetry } from '@/components/scroll-telemetry'
import { Skills } from '@/components/skills'

import { homeSeo } from '@/lib/seo'

export default function Home() {
  const lang = useLang()
  return (
    <div className="flex flex-col gap-24 md:gap-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeSeo(lang).jsonLd),
        }}
      />
      <Hero lang={lang} />
      <Experience />
      <Projects />
      <Apps />
      <Skills />
      <Contact />
      <ScrollTelemetry />
    </div>
  )
}
