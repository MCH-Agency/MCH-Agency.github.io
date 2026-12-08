// Legal pages, taken from mch-agency.com (version of 7 August 2026).
// Only the hosting changed: the site is now served by GitHub Pages (GitHub, Inc.), the form and CRM stay on GoHighLevel.
// GitHub publishes no phone number for GitHub, Inc., so the hosting block gives its postal address only.

export type LegalBlock = string | { table: Array<[string, string]>; head: [string, string] } | { list: string[] }
export type LegalSection = { title: string; blocks: LegalBlock[] }
export type LegalPage = { title: string; badge: string; intro: string; sections: LegalSection[]; updated: string }

const EDITOR = 'Charles Michelesi, Entrepreneur Individuel (EI)'
const ADDRESS = '45 rue Saint-Joseph, 59110 La Madeleine, France'
const SIRET = '894 643 188 00028'
export const LEGAL_EMAIL = 'charles@mch-agency.com'

export const mentionsLegales: LegalPage = {
  badge: 'Informations légales',
  title: 'Mentions légales',
  intro:
    'Conformément à l’article 6-III de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l’économie numérique (LCEN).',
  updated: '8 décembre 2026',
  sections: [
    {
      title: '1. Éditeur du site',
      blocks: [
        'Le présent site est édité par :',
        {
          list: [
            EDITOR,
            'Statut juridique : Entreprise individuelle sous le régime de la micro-entreprise',
            `Adresse du siège social : ${ADDRESS}`,
            `Numéro SIRET : ${SIRET}`,
            'Immatriculation : Registre National des Entreprises (RNE), depuis le 24 février 2021, non inscrit au Registre du Commerce et des Sociétés',
            'Capital social : Non applicable (entreprise individuelle)',
            'TVA intracommunautaire : TVA non applicable, article 293 B du Code général des impôts',
            `Adresse électronique : ${LEGAL_EMAIL}`,
          ],
        },
      ],
    },
    {
      title: '2. Directeur de la publication',
      blocks: ['Monsieur Charles Michelesi, en sa qualité d’éditeur du site.'],
    },
    {
      title: '3. Hébergement',
      blocks: [
        'Le site est hébergé par :',
        { list: ['GitHub, Inc. (service GitHub Pages)', '88 Colin P. Kelly Jr. Street', 'San Francisco, CA 94107', 'États-Unis'] },
        'Le formulaire de prise de rendez-vous et l’outil de gestion de la relation client sont hébergés par LeadConnector LLC (GoHighLevel), 400 E Royal Pkwy, Suite 290, Irving, TX 75039, États-Unis.',
      ],
    },
    {
      title: '4. Propriété intellectuelle',
      blocks: [
        'L’ensemble des éléments composant le présent site (structure, textes, visuels, logotypes, chartes graphiques, bases de données, éléments logiciels) est protégé par le droit de la propriété intellectuelle et demeure la propriété exclusive de l’Éditeur ou de ses ayants droit.',
        'La dénomination « Méthode BLOC », ainsi que les signes distinctifs associés, constituent des éléments identifiant les prestations de l’Éditeur.',
        'Toute reproduction, représentation, adaptation, modification ou exploitation, totale ou partielle, de ces éléments, par quelque procédé et sur quelque support que ce soit, sans autorisation écrite préalable de l’Éditeur, constitue une contrefaçon sanctionnée par les articles L. 335-2 et suivants du Code de la propriété intellectuelle.',
      ],
    },
    {
      title: '5. Limitation de responsabilité',
      blocks: [
        'L’Éditeur s’efforce d’assurer l’exactitude et la mise à jour des informations diffusées sur le site. Il ne saurait toutefois garantir l’exhaustivité, la précision ou l’absence d’erreur de ces informations, lesquelles sont fournies à titre indicatif et sont susceptibles d’évoluer.',
        'Les chiffres, résultats et performances mentionnés sur le site correspondent à des résultats observés auprès de clients existants. Ils sont communiqués à titre illustratif et ne constituent ni une garantie ni un engagement de résultat au bénéfice d’un prospect ou d’un client.',
        'L’Éditeur ne saurait être tenu responsable des dommages directs ou indirects résultant de l’accès au site, de son utilisation, ou de l’impossibilité d’y accéder.',
      ],
    },
    {
      title: '6. Liens hypertextes',
      blocks: [
        'Le site peut contenir des liens vers des sites tiers. L’Éditeur n’exerce aucun contrôle sur ces sites et décline toute responsabilité quant à leur contenu, leurs pratiques ou leur politique de confidentialité.',
      ],
    },
    {
      title: '7. Protection des données personnelles',
      blocks: [
        'Les modalités de collecte et de traitement des données à caractère personnel sont détaillées dans la Politique de confidentialité.',
      ],
    },
  ],
}

export const politiqueConfidentialite: LegalPage = {
  badge: 'Données personnelles',
  title: 'Politique de confidentialité',
  intro:
    'Conformément au Règlement (UE) 2016/679 (RGPD) et à la loi n° 78-17 du 6 janvier 1978 modifiée dite « Informatique et Libertés ».',
  updated: '8 décembre 2026',
  sections: [
    {
      title: '1. Responsable du traitement',
      blocks: [
        'Le responsable du traitement des données collectées via le site est :',
        { list: [EDITOR, ADDRESS, `SIRET : ${SIRET}`, `Contact : ${LEGAL_EMAIL}`] },
      ],
    },
    {
      title: '2. Données collectées',
      blocks: [
        'Sont collectées, via le formulaire de prise de rendez-vous du site, les données suivantes :',
        {
          head: ['Catégorie', 'Données'],
          table: [
            ['Identification', 'Prénom, nom'],
            ['Coordonnées', 'Adresse électronique, numéro de téléphone'],
            [
              'Données professionnelles',
              'Métier exercé, chiffre d’affaires annuel, nombre de salariés, canaux d’acquisition actuels, adresse du site internet',
            ],
            ['Données techniques', 'Adresse IP, données de navigation, identifiants de session'],
          ],
        },
        'Les données marquées comme obligatoires dans le formulaire sont nécessaires au traitement de la demande. À défaut de communication, la demande de rendez-vous ne peut être traitée.',
      ],
    },
    {
      title: '3. Finalités et bases légales',
      blocks: [
        {
          head: ['Finalité', 'Base légale (art. 6 RGPD)'],
          table: [
            ['Traitement des demandes de rendez-vous et de contact', 'Mesures précontractuelles, art. 6.1.b'],
            ['Exécution des prestations et gestion de la relation client', 'Exécution du contrat, art. 6.1.b'],
            ['Prise de contact téléphonique, par SMS ou messagerie relative au rendez-vous', 'Consentement, art. 6.1.a'],
            [
              'Prospection commerciale par voie électronique',
              'Consentement, ou intérêt légitime tenant au développement de l’activité commerciale de l’Éditeur auprès de professionnels, art. 6.1.a / 6.1.f',
            ],
            ['Obligations comptables et fiscales', 'Obligation légale, art. 6.1.c'],
            ['Mesure d’audience et amélioration du site', 'Consentement, art. 6.1.a'],
          ],
        },
        'Aucune décision produisant des effets juridiques ou affectant significativement une personne n’est prise sur le fondement exclusif d’un traitement automatisé, y compris le profilage.',
      ],
    },
    {
      title: '4. Destinataires et sous-traitants',
      blocks: [
        'Les données sont destinées à Charles Michelesi (EI) et, le cas échéant, aux sous-traitants intervenant dans le cadre de la fourniture des services :',
        {
          list: [
            'GitHub, Inc. (GitHub Pages), hébergement du site et enregistrement des adresses IP des visiteurs à des fins de sécurité (États-Unis)',
            'LeadConnector LLC (GoHighLevel), hébergement du formulaire et de l’outil de gestion de la relation client (États-Unis)',
            'Meta Platforms Ireland Ltd., diffusion et mesure des campagnes publicitaires',
            'Google Ireland Ltd., diffusion et mesure des campagnes publicitaires, mesure d’audience',
          ],
        },
        'Aucune donnée n’est cédée, louée ou vendue à des tiers à des fins commerciales.',
      ],
    },
    {
      title: '5. Transferts hors Union européenne',
      blocks: [
        'L’hébergement du site et des données est assuré par des sociétés établies aux États-Unis (GitHub, Inc. et LeadConnector LLC). Ces transferts hors de l’Espace économique européen sont encadrés par :',
        {
          list: [
            'la décision d’adéquation de la Commission européenne du 10 juillet 2023 relative au EU-U.S. Data Privacy Framework, lorsque le prestataire y est certifié ; et/ou',
            'la conclusion de clauses contractuelles types adoptées par la Commission européenne, assorties de mesures supplémentaires appropriées.',
          ],
        },
        `Une copie de ces garanties peut être obtenue sur simple demande adressée à ${LEGAL_EMAIL}.`,
      ],
    },
    {
      title: '6. Durées de conservation',
      blocks: [
        {
          head: ['Données', 'Durée'],
          table: [
            ['Prospects n’ayant pas contracté', '3 ans à compter du dernier contact'],
            ['Clients, données de gestion commerciale', 'Durée de la relation contractuelle, puis 3 ans'],
            ['Pièces comptables et factures', '10 ans (art. L. 123-22 du Code de commerce)'],
            [
              'Preuve du consentement au démarchage téléphonique',
              '3 ans minimum à compter du recueil (loi n° 2025-594 du 30 juin 2025)',
            ],
            ['Cookies et traceurs', '13 mois maximum'],
          ],
        },
      ],
    },
    {
      title: '7. Vos droits',
      blocks: [
        'Toute personne dispose des droits suivants sur ses données : droit d’accès, de rectification, d’effacement, de limitation du traitement, d’opposition, de portabilité, ainsi que du droit de définir des directives relatives au sort de ses données après son décès.',
        'Lorsque le traitement repose sur le consentement, celui-ci peut être retiré à tout moment, sans que ce retrait n’affecte la licéité du traitement effectué antérieurement.',
        `Ces droits s’exercent par courrier électronique à ${LEGAL_EMAIL} ou par courrier postal à l’adresse du siège social. Une réponse est apportée dans un délai d’un mois à compter de la réception de la demande. Une pièce justificative d’identité peut être demandée en cas de doute raisonnable sur l’identité du demandeur.`,
        'En cas de réponse insatisfaisante, toute personne peut introduire une réclamation auprès de la Commission Nationale de l’Informatique et des Libertés (CNIL), 3 place de Fontenoy, TSA 80715, 75334 Paris Cedex 07, www.cnil.fr.',
      ],
    },
    {
      title: '8. Prospection téléphonique',
      blocks: [
        'Le numéro de téléphone communiqué via le formulaire est utilisé exclusivement pour la prise de contact et le suivi du rendez-vous sollicité, sur la base du consentement explicite recueilli lors de la soumission du formulaire.',
        `Conformément à la loi n° 2025-594 du 30 juin 2025, applicable depuis le 11 août 2026, aucun appel de prospection n’est passé sans consentement préalable explicite, libre, spécifique, éclairé et révocable. Ce consentement peut être retiré à tout moment, sans formalité, par simple demande adressée à ${LEGAL_EMAIL}.`,
        'La preuve du consentement recueilli est conservée pendant une durée minimale de trois ans et peut être communiquée à toute personne concernée sur simple demande.',
      ],
    },
    {
      title: '9. Cookies et traceurs',
      blocks: [
        'Le site lui-même ne dépose aucun cookie de mesure d’audience ni de publicité. Le formulaire de prise de rendez-vous, fourni par LeadConnector (GoHighLevel), peut déposer les cookies strictement nécessaires à son fonctionnement.',
        'Les cookies strictement nécessaires au fonctionnement du site ne requièrent pas de consentement. Tout autre cookie ne serait déposé qu’après recueil du consentement de l’utilisateur, lequel peut être retiré à tout moment via les paramètres du navigateur.',
      ],
    },
    {
      title: '10. Sécurité',
      blocks: [
        'L’Éditeur met en œuvre les mesures techniques et organisationnelles appropriées afin de préserver la sécurité, l’intégrité et la confidentialité des données, notamment le chiffrement des communications (HTTPS), la limitation des accès et l’authentification renforcée des comptes.',
      ],
    },
    {
      title: '11. Modification de la présente politique',
      blocks: [
        'La présente politique de confidentialité peut être modifiée à tout moment afin de refléter les évolutions légales, réglementaires ou techniques. La version applicable est celle publiée sur le site à la date de consultation.',
      ],
    },
  ],
}
