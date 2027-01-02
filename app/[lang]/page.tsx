import { Apps } from '@/components/apps'
import { Contact } from '@/components/contact'
import { Experience } from '@/components/experience'
import { Hero } from '@/components/hero'
import { LatestPosts } from '@/components/latest-posts'
import { Projects } from '@/components/projects'
import { ScrollTelemetry } from '@/components/scroll-telemetry'
import { Skills } from '@/components/skills'

import { homeSeo } from '@/lib/seo'

export default async function Home({
  params,
}: {
  params: Promise<{ lang: 'en' | 'es' }>
}) {
  const { lang } = await params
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
      <LatestPosts lang={lang} />
      <Skills />
      <Contact />
      <ScrollTelemetry />
    </div>
  )
}
