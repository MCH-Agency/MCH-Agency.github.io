import { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRightIcon,
  CalendarCheckIcon,
  CheckIcon,
  GoogleLogoIcon,
  PhoneCallIcon,
  RocketLaunchIcon,
  StarIcon,
  XIcon,
} from '@phosphor-icons/react'

import { CtaButton, Eyebrow, Section, SectionHead } from './shell'
import { WhatsappProof } from './whatsapp-phone'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { blocSteps, diagnosticAgenda, faq, forYou, journey, notForYou, problems, reviews } from '@/content/home'
import { SITE } from '@/lib/site'
import { cn } from '@/lib/utils'

/* 1. Hero ---------------------------------------------------------------- */

export function HeroTitle({ className }: { className?: string }) {
  return (
    <h1
      id="hero-title"
      className={cn(
        'max-w-[11.75em] text-[2.5rem] leading-[1.08] font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl lg:leading-[1.05]',
        className,
      )}
    >
      <span className="mr-1 inline-block border border-foreground/40 bg-foreground/10 px-2 leading-[1.1]">30&nbsp;à&nbsp;45</span>{' '}
      demandes de devis{' '}
      <span className="relative inline-block whitespace-nowrap">
        <svg
          viewBox="0 0 219 24"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
          className="absolute inset-x-0 -bottom-2 h-[0.3em] w-full text-brand lg:-bottom-3"
        >
          <path d="M0.5 2H218L21 12.5H182.5L48.5 21.5H151" stroke="currentColor" strokeWidth="4" vectorEffect="non-scaling-stroke" />
        </svg>
        <span className="relative">exclusives</span>
      </span>{' '}
      par&nbsp;mois.
    </h1>
  )
}

export function HeroSubtitle({ className }: { className?: string }) {
  return (
    <p className={cn('max-w-[24.7em] text-lg leading-8 text-muted-foreground md:text-xl lg:text-2xl lg:leading-9', className)}>
      Système en place en 14&nbsp;jours.
      <br className="max-sm:hidden" /> Vous ne touchez à&nbsp;rien.
    </p>
  )
}

export function HeroFinePrint({ className }: { className?: string }) {
  return (
    <p className={cn('max-w-[29em] text-sm leading-6 text-subtle', className)}>
      Pour les entreprises du bâtiment et de l’habitat de plus de 4&nbsp;salariés. 20&nbsp;minutes, sans engagement.
    </p>
  )
}

export function Hero() {
  return (
    <Section labelledBy="hero-title" className="py-12 md:py-20 lg:py-24">
      <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
        <div className="flex flex-col items-start">
          <Eyebrow>Bâtiment &amp; habitat</Eyebrow>
          <HeroTitle className="mt-6" />
          <HeroSubtitle className="mt-8" />
          <CtaButton className="mt-8" />
          <HeroFinePrint className="mt-4" />
        </div>
        <WhatsappProof />
      </div>
    </Section>
  )
}

/* 2. Problem ------------------------------------------------------------- */

export function Problem() {
  return (
    <Section labelledBy="probleme-title" className="py-20 lg:py-28">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="flex flex-col items-start gap-4 lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>Le problème</Eyebrow>
          <h2 id="probleme-title" className="max-w-[18ch] text-4xl leading-[1.05] font-extrabold tracking-tight text-balance lg:text-5xl">
            Vous avez sûrement déjà essayé une de ces trois&nbsp;solutions.
          </h2>
        </div>

        <ol className="border-t border-border">
          {problems.map((p, i) => (
            <li key={p.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 border-b border-border py-7 md:gap-x-8 md:py-9">
              <span className="text-sm font-semibold text-subtle tabular-nums" aria-hidden="true">
                0{i + 1}
              </span>
              <div>
                <h3 className="flex items-start gap-3 text-xl font-semibold tracking-tight md:text-2xl">
                  <XIcon className="mt-1 size-5 shrink-0 text-no md:mt-1.5" weight="bold" aria-hidden="true" />
                  {p.title}
                </h3>
                <p className="mt-3 max-w-[56ch] text-pretty text-base leading-7 text-muted-foreground">{p.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}

/* 3. Méthode BLOC -------------------------------------------------------- */

export function Method() {
  return (
    <Section id="methode" labelledBy="methode-title" className="py-20 lg:py-28">
      <SectionHead
        id="methode-title"
        eyebrow="La Méthode BLOC™"
        title={
          <>
            Quatre étapes.
            <br className="max-sm:hidden" /> Comme un bloc de béton&nbsp;: une fois posé, il&nbsp;tient.
          </>
        }
      />

      <div className="mt-12 grid gap-px border border-border bg-border md:mt-16 md:grid-cols-2 lg:mt-20 lg:grid-cols-4">
        {blocSteps.map((s) => (
          <article key={s.letter} data-slot="card" className="row-span-2 grid grid-rows-subgrid gap-px">
            <div data-slot="card-content" className="bg-background p-6">
              <div className="flex items-start justify-between gap-4">
                <span className="text-6xl leading-none font-extrabold tracking-tight" aria-hidden="true">
                  {s.letter}
                </span>
                <span data-slot="badge" className="border border-border px-2 py-0.5 text-xs font-medium text-muted-foreground">
                  {s.when}
                </span>
              </div>
              <h3 data-slot="card-title" className="mt-6 text-xl font-semibold tracking-tight">
                {s.name}
              </h3>
              <p data-slot="card-description" className="mt-1 text-sm text-muted-foreground">
                {s.tagline}
              </p>
              <ul className="mt-5 space-y-2.5 text-sm leading-6 text-muted-foreground">
                {s.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 bg-subtle" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <p data-slot="card-footer" className="bg-muted px-6 py-5 text-sm leading-6 text-muted-foreground">
              <span className="font-semibold text-foreground">Objectif&nbsp;:</span> {s.goal}
            </p>
          </article>
        ))}
      </div>
    </Section>
  )
}

/* 4. For / not for ------------------------------------------------------- */

export function ForWho() {
  return (
    <Section labelledBy="pour-qui-title" className="py-20 lg:py-28">
      <SectionHead id="pour-qui-title" eyebrow="Avant d’aller plus loin" title="Ce système n’est pas fait pour tout le&nbsp;monde." />

      <div className="mx-auto mt-12 grid max-w-4xl gap-4 md:mt-16 md:grid-cols-2 md:gap-8">
        <div className="border border-yes/80 bg-yes/15 p-6 shadow-md md:p-8">
          <h3 className="text-xl font-semibold tracking-tight">C’est pour vous si</h3>
          <ul className="mt-5 space-y-3">
            {forYou.map((line) => (
              <li key={line} className="flex gap-3 text-base leading-7 text-yes-foreground">
                <CheckIcon className="mt-1 size-5 shrink-0 text-yes" weight="bold" aria-hidden="true" />
                {line}
              </li>
            ))}
          </ul>
        </div>
        <div className="border border-no/80 bg-no/15 p-6 shadow-md md:p-8">
          <h3 className="text-xl font-semibold tracking-tight">Ce n’est pas pour vous si</h3>
          <ul className="mt-5 space-y-3">
            {notForYou.map((line) => (
              <li key={line} className="flex gap-3 text-base leading-7 text-no-foreground">
                <XIcon className="mt-1 size-5 shrink-0 text-no" weight="bold" aria-hidden="true" />
                {line}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}

/* 5. Google reviews ------------------------------------------------------ */

function Stars({ className }: { className?: string }) {
  return (
    <span className={cn('flex gap-0.5 text-[#fbbc04]', className)} aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <StarIcon key={i} weight="fill" className="size-4" />
      ))}
    </span>
  )
}

export function Reviews() {
  return (
    <Section labelledBy="avis-title" className="py-20 lg:py-28">
      <SectionHead id="avis-title" eyebrow="Avis Google · 5,0" title="Ce qu’en disent les entreprises qui travaillent avec&nbsp;moi." />

      <div className="mt-12 grid gap-px border border-border bg-border md:mt-16 lg:grid-cols-[minmax(0,4fr)_minmax(0,4fr)_minmax(0,3fr)]">
        {reviews.map((r) => (
          <figure key={r.author} className="flex flex-col bg-background p-6 md:p-8">
            <div className="flex items-center justify-between gap-4">
              <Stars />
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-subtle">
                <GoogleLogoIcon className="size-3.5" aria-hidden="true" />
                Avis Google
              </span>
            </div>
            <blockquote className="mt-5 flex-1 text-pretty text-base leading-7 text-foreground/90">« {r.text} »</blockquote>
            <figcaption className="mt-6 flex items-center gap-3 border-t border-dashed border-rail pt-5">
              <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center bg-card text-sm font-semibold ring-1 ring-foreground/10">
                {r.initial}
              </span>
              <span>
                <span className="block text-sm font-semibold">{r.author}</span>
                <span className="block text-sm leading-5 text-muted-foreground">{r.company}</span>
              </span>
            </figcaption>
          </figure>
        ))}

        <div className="flex flex-col justify-between gap-8 bg-muted p-6 md:p-8">
          <div>
            <p className="text-6xl font-extrabold tracking-tight tabular-nums">5,0</p>
            <Stars className="mt-3" />
            <p className="mt-3 text-sm leading-6 text-muted-foreground">Note moyenne sur Google.</p>
          </div>
          <div>
            <a
              href={SITE.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 border border-input bg-input/30 px-4 text-sm font-medium transition-colors outline-none hover:bg-input/50 focus-visible:ring-3 focus-visible:ring-ring active:translate-y-px"
            >
              Voir les avis sur Google
              <ArrowUpRightIcon className="size-4" aria-hidden="true" />
            </a>
            <p className="mt-4 text-xs leading-5 text-subtle">Avis publiés sur la fiche Google de MCH-Agency, reproduits sans modification.</p>
          </div>
        </div>
      </div>
    </Section>
  )
}

/* 6. Who is behind ------------------------------------------------------- */

export function About() {
  return (
    <Section labelledBy="qui-title" className="py-20 lg:py-28">
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <figure data-slot="card" className="w-full max-w-sm bg-card ring-1 ring-foreground/10 lg:max-w-none">
          <img src="/charles.webp" width={800} height={800} loading="lazy" decoding="async" alt="Portrait de Charles Michelesi" className="aspect-square w-full object-cover" />
          <figcaption data-slot="card-footer" className="border-t border-border bg-muted/50 px-5 py-4">
            <p className="text-base font-semibold">Charles Michelesi</p>
            <p className="text-sm text-muted-foreground">Fondateur, basé près de Lille</p>
          </figcaption>
        </figure>

        <div className="flex flex-col items-start">
          <Eyebrow>Qui est derrière</Eyebrow>
          <h2 id="qui-title" className="mt-4 max-w-[18ch] text-4xl leading-[1.05] font-extrabold tracking-tight text-balance lg:text-5xl">
            Vous parlez à celui qui fait le&nbsp;travail.
          </h2>
          <div className="mt-8 max-w-[60ch] space-y-5 text-base leading-7 text-pretty text-muted-foreground md:text-lg md:leading-8">
            <p>
              Pas de commercial qui vous vend le projet puis disparaît, pas de chef de projet junior qui découvre votre métier. C’est moi qui fais votre
              diagnostic, moi qui monte vos campagnes, moi qui les ajuste chaque semaine.
            </p>
            <p>
              Une campagne qui ralentit, je m’en occupe le jour même, pas au bilan de fin de mois. C’est un réflexe de pompier volontaire, ce que je suis
              depuis 2013&nbsp;: quand ça sonne, on&nbsp;y&nbsp;va.
            </p>
          </div>

          <dl className="mt-10 grid w-full gap-px border border-border bg-border sm:grid-cols-[1fr_1fr_1.5fr]">
            {[
              ['10', 'clients maximum'],
              ['100 %', 'bâtiment et habitat'],
              ['Depuis 2013', 'pompier volontaire'],
            ].map(([value, label]) => (
              <div key={label} className="flex flex-col gap-1 bg-background p-5">
                <dt className="order-2 text-sm text-muted-foreground">{label}</dt>
                <dd className="order-1 text-3xl font-extrabold tracking-tight whitespace-nowrap tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  )
}

/* 7. Journey ------------------------------------------------------------- */

const journeyIcons = [CalendarCheckIcon, RocketLaunchIcon, PhoneCallIcon]

export function Journey() {
  return (
    <Section labelledBy="parcours-title" className="py-20 lg:py-28">
      <SectionHead id="parcours-title" eyebrow="Si on travaille ensemble" title="Du premier appel à vos premières demandes." />

      <ol className="mt-12 grid gap-12 md:mt-16 lg:mt-20 lg:grid-cols-3 lg:gap-10">
        {journey.map((step, i) => {
          const Icon = journeyIcons[i]
          return (
            <li key={step.title} className="relative pl-16">
              <span aria-hidden="true" className="absolute top-0 left-0 grid size-11 place-items-center bg-card ring-1 ring-foreground/10">
                <Icon className="size-6" />
              </span>
              <p className="text-sm font-medium text-subtle">
                <span className="tabular-nums">0{i + 1}</span> · {step.when}
              </p>
              <h3 className="mt-1 text-xl font-semibold tracking-tight">{step.title}</h3>
              <p className="mt-3 text-pretty text-base leading-7 text-muted-foreground">{step.text}</p>
            </li>
          )
        })}
      </ol>

      <div className="mt-14 flex justify-center lg:mt-20">
        <CtaButton />
      </div>
    </Section>
  )
}

/* 8. FAQ ----------------------------------------------------------------- */

export function Faq() {
  return (
    <Section labelledBy="faq-title" className="py-20 lg:py-28">
      <SectionHead id="faq-title" eyebrow="Questions fréquentes" title="Les questions qu’on me pose avant le&nbsp;diagnostic." />

      <Accordion className="mx-auto mt-12 max-w-3xl border-y border-border md:mt-16">
        {faq.map((item) => (
          <AccordionItem key={item.q} value={item.q} className="border-border">
            <AccordionTrigger className="gap-4 py-5 text-base font-semibold hover:no-underline focus-visible:ring-offset-2 focus-visible:ring-offset-background md:text-lg **:data-[slot=accordion-trigger-icon]:mt-1 **:data-[slot=accordion-trigger-icon]:size-5">
              {item.q}
            </AccordionTrigger>
            <AccordionContent className="pb-6 text-base leading-7 text-pretty text-muted-foreground">
              <p className="max-w-[65ch]">{item.a}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Section>
  )
}

/* 9. Booking (GoHighLevel calendar) -------------------------------------- */

function GhlBooking() {
  const ref = useRef<HTMLDivElement>(null)
  const [show, setShow] = useState(false)

  // Load the calendar only when the visitor gets close to it: the page stays fast.
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.location.hash === '#reserver' || !('IntersectionObserver' in window)) {
      setShow(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShow(true)
          io.disconnect()
        }
      },
      { rootMargin: '1200px 0px' },
    )
    io.observe(el)
    const onHash = () => window.location.hash === '#reserver' && setShow(true)
    window.addEventListener('hashchange', onHash)
    return () => {
      io.disconnect()
      window.removeEventListener('hashchange', onHash)
    }
  }, [])

  // GoHighLevel's script sizes the calendar to its content at each step (day, time, details).
  useEffect(() => {
    if (!show || document.querySelector('script[data-ghl-embed]')) return
    const s = document.createElement('script')
    s.src = 'https://link.msgsndr.com/js/form_embed.js'
    s.async = true
    s.dataset.ghlEmbed = 'true'
    document.body.appendChild(s)
  }, [show])

  return (
    <div ref={ref} className="min-h-[760px] bg-white">
      {show ? (
        <iframe
          src={`https://api.leadconnectorhq.com/widget/booking/${SITE.ghlCalendarId}`}
          id={`${SITE.ghlCalendarId}_booking`}
          title="Calendrier : réserver mon diagnostic offert"
          scrolling="no"
          className="block min-h-[760px] w-full overflow-hidden border-0"
        />
      ) : (
        <p className="grid min-h-[760px] place-items-center p-6 text-sm text-neutral-600">Chargement du calendrier…</p>
      )}
    </div>
  )
}

export function Booking() {
  return (
    <Section id="reserver" labelledBy="reserver-title" className="py-20 lg:py-28">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
        <div className="flex flex-col items-start gap-4 lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>Diagnostic offert</Eyebrow>
          <h2 id="reserver-title" className="max-w-[16ch] text-4xl leading-[1.05] font-extrabold tracking-tight text-balance lg:text-5xl">
            Réservez votre diagnostic&nbsp;offert.
          </h2>
          <p className="max-w-[44ch] text-lg leading-8 text-muted-foreground">
            Choisissez un créneau de 20&nbsp;minutes, sans engagement. Pendant l’appel, on&nbsp;regarde&nbsp;:
          </p>
          <ul className="mt-2 max-w-[52ch] space-y-3">
            {diagnosticAgenda.map((a) => (
              <li key={a.label} className="flex gap-3 text-base leading-7 text-pretty text-muted-foreground">
                <CheckIcon className="mt-1 size-5 shrink-0 text-yes" weight="bold" aria-hidden="true" />
                <span>
                  <span className="font-semibold text-foreground">{a.label}</span>&nbsp;: {a.text}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* On phones the calendar takes the full screen width (it needs about 310px, the column leaves 270px on a 320px screen). */}
        <div data-slot="card" className="-mx-[25px] overflow-hidden ring-1 ring-foreground/10 md:mx-0">
          <GhlBooking />
        </div>
      </div>
    </Section>
  )
}
