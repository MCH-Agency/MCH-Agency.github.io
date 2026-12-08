// Approved copy (validated by Charles on 2026-12-08). Change words here, not in the components.
import { fr } from '@/lib/fr'

export const problems = [
  {
    title: 'Le bouche-à-oreille ne suffit plus.',
    text: 'Votre carnet devient imprévisible. Vous acceptez des chantiers à faible marge par peur du vide, plutôt que de choisir les bons.',
  },
  {
    title: 'Vous avez acheté des leads.',
    text: 'C’est leur modèle : la même demande est vendue à 4 ou 5 concurrents de votre secteur. Vous vous battez sur le prix avant même le premier appel.',
  },
  {
    title: 'Une agence généraliste gère votre pub.',
    text: 'Elle ne connaît ni votre métier, ni vos marges, ni la réalité de vos chantiers. Vous passez votre temps à lui expliquer ce qu’elle devrait déjà savoir.',
  },
].map((p) => ({ title: fr(p.title), text: fr(p.text) }))

export const blocSteps = [
  {
    letter: 'B',
    name: 'Base',
    when: 'Semaines 1 et 2',
    tagline: 'L’audit de départ',
    items: ['Audit complet de votre situation', 'Votre secteur, défini précisément', 'Plan d’action à 60 jours'],
    goal: 'savoir où on va, avant de lancer quoi que ce soit.',
  },
  {
    letter: 'L',
    name: 'Lancement',
    when: 'Semaine 3',
    tagline: 'Le système démarre',
    items: [
      'Votre page de vente, en ligne',
      'Campagnes Facebook et/ou Google Ads',
      'Filtrage automatique des fausses demandes',
      'Alerte WhatsApp ou email vers votre commercial',
      'Toutes vos demandes centralisées, fini le fichier Excel',
    ],
    goal: 'votre système tourne, sans que vous ayez touché à rien.',
  },
  {
    letter: 'O',
    name: 'Optimisation',
    when: 'Semaines 4 à 8',
    tagline: 'On ajuste en continu',
    items: [
      'Autant de visuels testés que nécessaire',
      'Réglages chaque semaine',
      'Volume de demandes en hausse',
      'Premiers chantiers signés',
    ],
    goal: 'transformer les premiers résultats en rythme stable.',
  },
  {
    letter: 'C',
    name: 'Croissance',
    when: 'Ensuite',
    tagline: 'Le système tourne seul',
    items: ['Volume stable de demandes', 'Carnet rempli à l’avance', 'Marge qui remonte'],
    goal: 'vous ne pensez plus à votre acquisition. Elle tourne.',
  },
].map((s) => ({
  ...s,
  when: s.when.replace(/ (\d|et|à)/g, ' $1'),
  items: s.items.map(fr),
  goal: fr(s.goal),
}))

export const forYou = [
  'Vous avez plus de 4 salariés',
  'Vous êtes dans le bâtiment ou l’habitat',
  'Quelqu’un peut rappeler une demande dans la journée',
  'Votre marge tient sur des chantiers choisis, pas bradés',
].map(fr)

export const notForYou = [
  'Vous cherchez des demandes à 15 € l’unité',
  'Vous voulez tester un mois pour voir',
  'Personne ne décroche le téléphone en journée',
].map(fr)

// Google reviews: verbatim, never edited.
export const reviews = [
  {
    author: 'Mélodie',
    initial: 'M',
    company: 'Mon Plan Rénov · rénovation cuisine et salle de bain, extension de maison',
    text: 'Très bonne expérience avec Charles de MCH-Agency. Il est très réactif et surtout à l’écoute de nos besoins. Charles connaît très bien les enjeux liés à l’acquisition de clients et propose un accompagnement concret, avec une vraie volonté d’obtenir des résultats. Il sait également réajuster la stratégie lorsque c’est nécessaire. Les échanges sont clairs, le suivi est sérieux et recherche vraiment la qualité des prospects. Je recommande vivement MCH-Agency à tous les professionnels du bâtiment qui souhaitent développer leur activité et obtenir davantage de clients.',
  },
  {
    author: 'Paul R.',
    initial: 'P',
    company: 'Partenaire agence · projet menuiserie',
    text: 'Sérieux, disponible et efficace. Nous avons collaborer sur un client en commun pour de la de génération de prospects en menuiserie. Les campagnes ont été très efficaces, le client, après avoir testé bon nombres d’agence, à enfin pu se reposer sur un partenaire long terme. Si vous êtes une entreprise du BTP et que vous cherchez à trouver davantage de clients, vous pouvez faire appel à Charles sans soucis !',
  },
].map((r) => ({ ...r, text: fr(r.text) }))

export const journey = [
  {
    when: '20 minutes, cette semaine',
    title: 'Vous réservez votre diagnostic.',
    text: 'On regarde votre zone, vos métiers et ce que vous faites déjà en acquisition. À la fin de l’appel, vous savez quel volume viser chez vous et ce que ça coûte. Vous repartez avec une réponse nette, y compris si c’est non.',
  },
  {
    when: 'Jours 1 à 14',
    title: 'Vous validez, je lance.',
    text: 'Vous m’envoyez vos photos de chantier, votre zone d’intervention et le numéro qui recevra les alertes, puis vous ajoutez votre moyen de paiement sur le compte publicitaire. Le reste, je m’en occupe. Rien à installer, rien à valider techniquement.',
  },
  {
    when: 'À partir du jour 15',
    title: 'Votre téléphone sonne.',
    text: 'Chaque demande arrive sur votre WhatsApp avec le nom, le téléphone, la commune et le besoin. Vous rappelez, c’est votre seul travail. On fait un point chaque semaine sur ce qui rentre et sur ce qu’on ajuste.',
  },
].map((j) => ({ when: fr(j.when).replace(/ (\d|à)/g, ' $1'), title: fr(j.title), text: fr(j.text) }))

export const faq = [
  {
    q: 'Est-ce que ça fonctionne pour mon métier ?',
    a: 'Oui, si vous êtes une PME du bâtiment ou de l’habitat (couverture, menuiserie, piscine, rénovation globale…) de plus de 4 salariés. C’est ma seule spécialité : je connais vos marges, vos contraintes et la réalité de vos chantiers, contrairement aux agences généralistes.',
  },
  {
    q: 'En combien de temps vais-je voir les premières demandes ?',
    a: 'Votre système est opérationnel en 14 jours. Une fois les campagnes lancées, les premières demandes qualifiées arrivent en général en 24 à 48 heures. L’objectif est ensuite un flux régulier toute l’année, pas un pic ponctuel.',
  },
  {
    q: 'Y a-t-il un engagement de durée ?',
    a: 'Pas d’engagement sur 12 ou 24 mois comme dans les agences traditionnelles. Vous restez parce que le système remplit votre carnet et génère de la marge, pas parce qu’un contrat vous y oblige.',
  },
  {
    q: 'Comment se passe la facturation ?',
    a: 'Deux lignes séparées, aucune commission cachée. Votre budget publicitaire est versé directement à Meta ou Google, jamais par mon intermédiaire. Ma prestation est un forfait mensuel fixe, dont le montant dépend de votre zone et du volume visé. On le fixe ensemble pendant le diagnostic.',
  },
  {
    q: 'Vous gérez tout, qu’est-ce qu’il me reste à faire ?',
    a: 'Rappeler le client dès que l’alerte arrive sur votre WhatsApp. C’est tout. Publicités, pages de vente, filtrage des curieux et réglages techniques : je m’occupe de tout le moteur, vous gardez votre temps pour le terrain.',
  },
  {
    q: 'Et si je ne peux pas absorber 30 à 45 demandes ?',
    a: 'C’est vous qui décidez du volume. On peut démarrer plus bas, resserrer la zone ou cibler un seul type de chantier, puis monter quand vous êtes prêt : le budget publicitaire s’ajuste d’un mois sur l’autre. Ce sont des demandes de devis, pas des chantiers signés : vous choisissez ceux que vous chiffrez. Le seul vrai risque serait de ne pas rappeler. Si votre organisation ne peut pas suivre, je vous le dis pendant le diagnostic.',
  },
  {
    q: 'Pourquoi vous plutôt qu’une autre agence ?',
    a: 'Trois raisons : je ne travaille que dans le bâtiment et l’habitat, vos demandes ne sont jamais revendues à un concurrent, et je m’occupe de tout de A à Z sans vous faire perdre une heure sur la technique.',
  },
].map((f) => ({ q: fr(f.q), a: fr(f.a) }))

// What the 20 minutes cover: Charles's own words, from his « Diagnostic offert » calendar on GoHighLevel.
export const diagnosticAgenda = [
  { label: 'Votre situation', text: 'd’où viennent vos demandes de devis aujourd’hui (bouche-à-oreille, plateformes, pub).' },
  { label: 'Votre zone et vos chantiers', text: 'le type de travaux que vous voulez, là où vous voulez les faire.' },
  { label: 'Le coût', text: 'ce que coûterait une demande de devis dans votre secteur.' },
  { label: 'Le système', text: 'comment chaque demande arrive directement sur le téléphone de votre commercial.' },
  { label: 'Feuille de route offerte', text: 'un plan d’action clair, même si on ne travaille pas ensemble.' },
].map((a) => ({ label: a.label, text: fr(a.text) }))
