/** A real lead notification received by a client, rebuilt in HTML (contact details masked). */
export function WhatsappPhone() {
  return (
    <div
      role="img"
      aria-label="Notification WhatsApp d’un nouveau lead Cuisine et salle de bain : propriétaire d’une maison, code postal 83700, budget plus de 25 000 euros"
      className="relative w-[272px] rounded-[2.75rem] border border-border bg-[#0a0a0a] p-2.5 sm:w-[296px]"
    >
      <div className="relative flex h-[580px] flex-col overflow-hidden rounded-[2.2rem] bg-wa-chat sm:h-[600px]">
        <div className="relative h-11 shrink-0 bg-wa-chat">
          <div className="absolute top-2.5 left-1/2 h-6 w-24 -translate-x-1/2 rounded-full bg-black" />
        </div>

        <div className="flex flex-1 flex-col justify-end gap-3 overflow-hidden px-2.5 pb-3 text-[12.5px] leading-[1.38] text-wa-text sm:text-[13px]">
          <div className="ml-auto w-[93%] rounded-xl rounded-tr-sm bg-wa-bubble px-2.5 pt-2 pb-1.5">
            <p>
              … appartement
              <br />
              Budget&nbsp;: 10&nbsp;000&nbsp;€ – 25&nbsp;000&nbsp;€
            </p>
            <p className="mt-3">👉 Rappel sous 24h ouvrées, comme annoncé sur la&nbsp;page.</p>
            <p className="mt-0.5 flex items-center justify-end gap-1 text-[11px] text-wa-meta tabular-nums">
              19:06
              <svg viewBox="0 0 16 11" className="h-2.5 w-4 text-wa-tick" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M1 6l3 3 6-8M6 9l1 1 6-9" />
              </svg>
            </p>
          </div>

          <p className="mx-auto rounded-lg bg-wa-chip px-3 py-1 text-[11.5px] font-medium">mer. 15&nbsp;juil.</p>

          <div className="ml-auto w-[93%] origin-bottom-right rounded-xl rounded-tr-sm bg-wa-bubble px-2.5 pt-2 pb-2.5 motion-safe:animate-arrive">
            <p className="font-bold">notification_nouveau_lead</p>
            <p className="mt-2">🔔 Nouveau lead Cuisine/SDB 🚀</p>
            <p className="mt-3">
              Prénom&nbsp;: L•••
              <br />
              Nom&nbsp;: S•••
              <br />
              Téléphone&nbsp;: <span className="text-wa-link underline underline-offset-2">06&nbsp;••&nbsp;••&nbsp;••&nbsp;••</span>
              <br />
              Email&nbsp;: <span className="text-wa-link underline underline-offset-2">l•••@•••</span>
              <br />
              Code postal&nbsp;: 83700
              <br />
              Projet&nbsp;: Cuisine + salle de bain
              <br />
              Statut&nbsp;: Propriétaire d’une maison
              <br />
              Budget&nbsp;: Plus de 25&nbsp;000&nbsp;€
            </p>
            <p className="mt-3">👉 Rappel sous 24h ouvrées, comme annoncé sur la&nbsp;page.</p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 bg-wa-bar px-3 pt-2.5 pb-6 text-wa-text" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M12 4v16M4 12h16" />
          </svg>
          <div className="h-8 flex-1 rounded-full bg-[#2a2a2a]" />
          <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M4 8h3l2-2.5h6L17 8h3v11H4z" />
            <circle cx="12" cy="13" r="3.5" />
          </svg>
          <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6">
            <rect x="9" y="3" width="6" height="11" rx="3" />
            <path d="M5.5 11a6.5 6.5 0 0013 0M12 17.5V21" />
          </svg>
        </div>
      </div>
    </div>
  )
}

/** The phone on a dot-grid stage, framed like a codeline card, with its caption. */
export function WhatsappProof() {
  return (
    <figure data-slot="card" className="border border-border bg-background">
      <div className="relative grid place-items-center overflow-hidden px-4 py-10 md:py-12">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle,rgb(229_229_229/0.22)_1px,transparent_1px)] bg-size-[8px_8px]" />
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,var(--background)_85%)]" />
        <WhatsappPhone />
      </div>
      <figcaption data-slot="card-footer" className="border-t border-border bg-muted/50 px-4 py-3 text-sm leading-6 text-muted-foreground md:px-6">
        Exemple réel reçu par un client actif, plusieurs fois par jour. Coordonnées masquées.
      </figcaption>
    </figure>
  )
}
