import { createFileRoute } from '@tanstack/react-router'

import { SiteFooter, SiteHeader } from '@/components/site/header-footer'
import { About, Booking, Faq, ForWho, Hero, Journey, Method, Problem, Reviews } from '@/components/site/sections'
import { SITE } from '@/lib/site'

export const Route = createFileRoute('/')({
  head: () => ({
    links: [
      { rel: 'canonical', href: `${SITE.url}/` },
      { rel: 'preload', href: '/logo-mch-320.webp', as: 'image' },
    ],
    meta: [{ property: 'og:url', content: `${SITE.url}/` }],
  }),
  component: Home,
})

function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Problem />
        <Method />
        <ForWho />
        <Reviews />
        <About />
        <Journey />
        <Faq />
        <Booking />
      </main>
      <SiteFooter />
    </>
  )
}
