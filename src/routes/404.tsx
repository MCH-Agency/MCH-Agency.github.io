import { createFileRoute } from '@tanstack/react-router'

import { NotFound } from '@/components/site/not-found'

// Prerendered to 404.html: GitHub Pages shows it for any unknown address.
export const Route = createFileRoute('/404')({
  head: () => ({ meta: [{ title: 'Page introuvable · MCH-Agency' }, { name: 'robots', content: 'noindex' }] }),
  component: NotFound,
})
