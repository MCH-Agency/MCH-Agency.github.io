import { cn } from '@/lib/utils'
import { SITE } from '@/lib/site'

/** The codeline frame: a full-bleed dashed line under a centered column with dashed side rails. */
export function Section({
  children,
  className,
  id,
  as: Tag = 'section',
  labelledBy,
}: {
  children: React.ReactNode
  className?: string
  id?: string
  as?: 'section' | 'div' | 'header' | 'footer'
  labelledBy?: string
}) {
  return (
    <div className="border-b border-dashed border-rail">
      <Tag
        id={id}
        aria-labelledby={labelledBy}
        className={cn(
          'mx-2 max-w-6xl border-x border-dashed border-rail bg-background px-4 md:mx-4 lg:mx-12 lg:px-8 xl:mx-auto',
          className,
        )}
      >
        {children}
      </Tag>
    </div>
  )
}

/** Small square badge above a section title, sentence case, with a dot. */
export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      data-slot="badge"
      className={cn(
        'inline-flex items-center gap-2 border border-border bg-background px-2 py-1 text-sm font-medium text-foreground',
        className,
      )}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-muted-foreground" />
      {children}
    </span>
  )
}

/** The one action of the page: same words, same red pill, everywhere. */
export function CtaButton({ size = 'lg', className }: { size?: 'sm' | 'lg'; className?: string }) {
  return (
    <a
      href="/#reserver"
      data-slot="button"
      className={cn(
        'relative inline-flex items-center justify-center overflow-hidden rounded-full bg-primary font-semibold whitespace-nowrap text-primary-foreground transition-[background-color,transform] duration-150 ease-out outline-none hover:bg-[#c21f30] focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:translate-y-px',
        size === 'lg' &&
          'h-12 w-full px-4 text-[15px] after:pointer-events-none after:absolute after:inset-0 after:bg-[linear-gradient(110deg,transparent_30%,rgb(255_255_255/0.28)_50%,transparent_70%)] after:opacity-0 motion-safe:after:animate-shimmer motion-safe:after:opacity-100 min-[360px]:px-6 min-[360px]:text-base sm:w-auto',
        size === 'sm' && 'h-11 px-3 text-xs min-[360px]:px-4 min-[360px]:text-[13px] md:h-10 md:px-5 md:text-sm',
        className,
      )}
    >
      <span className="relative">{SITE.cta}</span>
    </a>
  )
}

/** Centered section head: badge, title, optional subtitle. */
export function SectionHead({
  eyebrow,
  title,
  id,
  children,
  className,
}: {
  eyebrow: React.ReactNode
  title: React.ReactNode
  id: string
  children?: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn('mx-auto flex max-w-2xl flex-col items-center gap-4 text-center', className)}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={id} className="max-w-[24ch] text-4xl leading-[1.05] font-extrabold tracking-tight text-balance lg:text-5xl">
        {title}
      </h2>
      {children}
    </div>
  )
}
