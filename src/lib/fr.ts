const NBSP = ' '

/** French typography: non-breaking space before : ; ? ! € %, inside « », and in numbers like 25 000. */
export function fr(text: string): string {
  return text
    .replace(/ ([:;?!€%»])/g, `${NBSP}$1`)
    .replace(/« /g, `«${NBSP}`)
    .replace(/(\d) (\d{3})/g, `$1${NBSP}$2`)
    .replace(/(\d) (jours|minutes|salariés|mois|semaines|ans|heures)/g, `$1${NBSP}$2`)
}
