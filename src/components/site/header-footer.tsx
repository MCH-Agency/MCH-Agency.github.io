import { InstagramLogoIcon, LinkedinLogoIcon, YoutubeLogoIcon } from '@phosphor-icons/react'
import { Link } from '@tanstack/react-router'

import { CtaButton } from './shell'
import { SITE } from '@/lib/site'

export function SiteHeader({ showCta = true }: { showCta?: boolean }) {
  return (
    <header className="sticky top-0 z-50 border-b border-dashed border-rail bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
      <div className="mx-2 flex max-w-6xl items-center justify-between gap-3 border-x border-dashed border-rail px-3 py-2 md:mx-4 md:px-4 lg:mx-12 lg:px-8 xl:mx-auto">
        <Link to="/" className="-ml-2 flex min-h-11 shrink-0 items-center outline-none focus-visible:ring-3 focus-visible:ring-ring" aria-label="MCH-Agency, accueil">
          <img src="/logo-mch-320.webp" width={320} height={160} alt="MCH-Agency" className="h-9 w-auto min-[360px]:h-11 md:h-12" />
        </Link>
        {showCta && <CtaButton size="sm" />}
      </div>
    </header>
  )
}

const socials = [
  { href: SITE.socials.instagram, label: 'Instagram', Icon: InstagramLogoIcon },
  { href: SITE.socials.linkedin, label: 'LinkedIn', Icon: LinkedinLogoIcon },
  { href: SITE.socials.youtube, label: 'YouTube', Icon: YoutubeLogoIcon },
]

export function SiteFooter() {
  return (
    <footer>
      <div className="mx-2 max-w-6xl border-x border-dashed border-rail px-4 py-12 md:mx-4 lg:mx-12 lg:px-8 xl:mx-auto">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <img src="/logo-mch-320.webp" width={320} height={160} alt="MCH-Agency" loading="lazy" className="-ml-2 h-12 w-auto" />
            <p className="mt-3 text-sm leading-6 text-muted-foreground">Demandes de devis exclusives, bâtiment et&nbsp;habitat.</p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:gap-16">
            <div>
              <p className="text-base font-semibold">Me suivre</p>
              <ul className="mt-3 space-y-1">
                {socials.map(({ href, label, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="-mx-1 inline-flex min-h-11 items-center gap-2 px-1 text-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring md:min-h-9"
                    >
                      <Icon className="size-4" aria-hidden="true" />
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-base font-semibold">Légal</p>
              <ul className="mt-3 space-y-1">
                <li>
                  <Link
                    to="/mentions-legales"
                    className="-mx-1 inline-flex min-h-11 items-center px-1 text-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring md:min-h-9"
                  >
                    Mentions légales
                  </Link>
                </li>
                <li>
                  <Link
                    to="/politique-confidentialite"
                    className="-mx-1 inline-flex min-h-11 items-center px-1 text-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring md:min-h-9"
                  >
                    Politique de confidentialité
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <p className="mt-12 border-t border-dashed border-rail pt-6 text-sm text-subtle">© 2026 MCH-Agency. Tous droits réservés.</p>
      </div>
    </footer>
  )
}
