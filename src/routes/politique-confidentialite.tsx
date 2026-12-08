import { createFileRoute } from '@tanstack/react-router'

import { LegalPageView } from '@/components/site/legal-page'
import { politiqueConfidentialite } from '@/content/legal'
import { SITE } from '@/lib/site'

export const Route = createFileRoute('/politique-confidentialite')({
  head: () => ({
    meta: [
      { title: 'Politique de confidentialité · MCH-Agency' },
      { name: 'description', content: 'Comment MCH-Agency collecte, utilise et protège les données envoyées via le formulaire de diagnostic.' },
      { property: 'og:description', content: 'Comment MCH-Agency collecte, utilise et protège les données envoyées via le formulaire de diagnostic.' },
      { property: 'og:title', content: 'Politique de confidentialité · MCH-Agency' },
      { property: 'og:url', content: `${SITE.url}/politique-confidentialite` },
    ],
    links: [{ rel: 'canonical', href: `${SITE.url}/politique-confidentialite` }],
  }),
  component: () => <LegalPageView page={politiqueConfidentialite} />,
})
