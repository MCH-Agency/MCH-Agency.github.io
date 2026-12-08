import { createFileRoute } from '@tanstack/react-router'

import { LegalPageView } from '@/components/site/legal-page'
import { mentionsLegales } from '@/content/legal'
import { SITE } from '@/lib/site'

export const Route = createFileRoute('/mentions-legales')({
  head: () => ({
    meta: [
      { title: 'Mentions légales · MCH-Agency' },
      { name: 'description', content: 'Mentions légales du site MCH-Agency : éditeur, hébergement, propriété intellectuelle.' },
      { property: 'og:description', content: 'Mentions légales du site MCH-Agency : éditeur, hébergement, propriété intellectuelle.' },
      { property: 'og:title', content: 'Mentions légales · MCH-Agency' },
      { property: 'og:url', content: `${SITE.url}/mentions-legales` },
    ],
    links: [{ rel: 'canonical', href: `${SITE.url}/mentions-legales` }],
  }),
  component: () => <LegalPageView page={mentionsLegales} />,
})
