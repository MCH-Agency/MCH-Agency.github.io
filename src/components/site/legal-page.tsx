import { SiteFooter, SiteHeader } from './header-footer'
import { Eyebrow, Section } from './shell'
import type { LegalBlock, LegalPage } from '@/content/legal'
import { fr } from '@/lib/fr'

function Block({ block }: { block: LegalBlock }) {
  if (typeof block === 'string') return <p>{fr(block)}</p>
  if ('list' in block)
    return (
      <ul className="space-y-1.5">
        {block.list.map((item) => (
          <li key={item} className="flex gap-3">
            <span aria-hidden="true" className="mt-3 size-1.5 shrink-0 bg-subtle" />
            {fr(item)}
          </li>
        ))}
      </ul>
    )
  return (
    <div className="overflow-x-auto border border-border">
      <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
        <thead className="bg-muted text-foreground">
          <tr>
            {block.head.map((h) => (
              <th key={h} scope="col" className="px-4 py-3 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.table.map(([a, b]) => (
            <tr key={a} className="border-t border-border align-top">
              <th scope="row" className="w-2/5 px-4 py-3 font-medium text-foreground">
                {fr(a)}
              </th>
              <td className="px-4 py-3">{fr(b)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function LegalPageView({ page }: { page: LegalPage }) {
  return (
    <>
      <SiteHeader />
      <main>
        <Section labelledBy="legal-title" className="py-16 lg:py-24">
          <article className="mx-auto max-w-3xl">
            <Eyebrow>{page.badge}</Eyebrow>
            <h1 id="legal-title" className="mt-4 text-4xl leading-[1.05] font-extrabold tracking-tight text-balance lg:text-5xl">
              {page.title}
            </h1>
            <p className="mt-6 text-lg leading-8 font-light text-muted-foreground">{fr(page.intro)}</p>

            <div className="mt-12 space-y-12">
              {page.sections.map((s) => (
                <section key={s.title}>
                  <h2 className="text-xl font-semibold tracking-tight">{s.title}</h2>
                  <div className="mt-4 space-y-4 text-base leading-7 text-pretty text-muted-foreground">
                    {s.blocks.map((b, i) => (
                      <Block key={i} block={b} />
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <p className="mt-14 border-t border-dashed border-rail pt-6 text-sm text-subtle">Document mis à jour le {page.updated}.</p>
          </article>
        </Section>
      </main>
      <SiteFooter />
    </>
  )
}
