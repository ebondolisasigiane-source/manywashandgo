// Toutes les informations de l'entreprise sont ici : modifiez-les à un seul endroit.

export const site = {
  name: 'MANY WASH AND GO',
  tagline: 'Le lavage vient à vous',
  phone: '+243 832 346 148',
  phoneHref: 'tel:+243832346148',
  whatsapp: '243832346148',
  email: 'Infos@manywashandgo.cd',
  emailUrgent: 'manywashandgo@gmail.com',
  socials: {
    tiktok: 'https://www.tiktok.com/@manywashandgo',
    facebook: 'https://www.facebook.com/share/1J5pJTUanL/',
    instagram: 'https://www.instagram.com/manywashandgo',
  },
};

// Informations légales affichées dans « Mentions légales » : laissez vide ('') ce qui n'existe pas encore,
// la ligne sera simplement masquée sur le site.
export const legal = {
  companyName: 'MANY WASH AND GO',
  legalForm: '', // ex. 'SARL', 'Établissement' ...
  rccm: '', // numéro RCCM
  idNat: '', // numéro d'identification nationale
  taxId: '', // numéro d'impôt
  address: '', // adresse du siège
  publisher: '', // nom du responsable de la publication
  lastUpdate: '15 décembre 2026',
};

// Outils externes : laissez vide tant que le compte n'est pas créé (rien n'est chargé).
export const integrations = {
  // Google Analytics 4 : identifiant de mesure « G-XXXXXXXXXX ». Ne se charge qu'après accord du visiteur.
  gaMeasurementId: '',
  // Google Search Console : contenu de la balise <meta name="google-site-verification" content="...">
  googleSiteVerification: '',
};

export const whatsappLink =(text = 'Bonjour MANY WASH AND GO, je souhaite réserver un lavage pour mon véhicule.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export type IconName =
  | 'office' | 'conference' | 'public' | 'car' | 'sofa' | 'leaf' | 'team' | 'shield'
  | 'clock' | 'check' | 'phone' | 'whatsapp' | 'mail' | 'arrow' | 'sparkle' | 'calendar';

export interface Service {
  slug: string;
  audience: 'entreprises' | 'particuliers';
  title: string;
  short: string;
  icon: IconName;
  metaDescription: string;
  intro: string;
  includes: string[];
  idealFor: string[];
  frequency?: string[];
}

// Le lavage automobile est le cœur de l'activité : il reste toujours en premier.
export const services: Service[] = [
  {
    slug: 'vehicules',
    audience: 'particuliers',
    title: 'Lavage automobile',
    short: 'Intérieur et extérieur, à domicile, au travail ou sur parking. Dès 15 $.',
    icon: 'car',
    metaDescription:
      'Lavage auto mobile intérieur et extérieur à domicile, au travail ou sur parking. Formules dès 15 $ et prestations à la carte.',
    intro:
      'Pas besoin de vous déplacer : notre équipe vient à vous avec tout son matériel. Du lavage rapide au soin complet (moteur, châssis, lustrage), votre véhicule retrouve son éclat d’origine.',
    includes: [
      'Aspiration complète de l’habitacle et du coffre',
      'Nettoyage intérieur : tableau de bord, portes, plastiques',
      'Lavage extérieur de la carrosserie et des jantes',
      'Shampouinage des sièges, tapis et moquettes',
      'Traitement des sièges en cuir',
      'Lustrage carrosserie, nettoyage moteur et châssis',
    ],
    idealFor: ['Particuliers', 'Flottes d’entreprise', 'Véhicules 4×4', 'Avant une vente ou un voyage'],
  },
  {
    slug: 'bureaux',
    audience: 'entreprises',
    title: 'Nettoyage de bureaux',
    short: 'Postes de travail, sols, sanitaires et espaces de pause, propres chaque jour.',
    icon: 'office',
    metaDescription:
      'Nettoyage de bureaux professionnel avec des produits non toxiques : postes de travail, sols, sanitaires, cuisines. Devis gratuit.',
    intro:
      'Un bureau propre, c’est des équipes plus sereines et une meilleure image auprès de vos visiteurs. Nos nettoyeurs expérimentés interviennent avant, pendant ou après vos heures d’ouverture, avec des produits sans danger pour vos employés.',
    includes: [
      'Dépoussiérage des bureaux, étagères et équipements',
      'Désinfection des points de contact (poignées, interrupteurs, claviers)',
      'Aspiration et lavage des sols, moquettes et tapis',
      'Nettoyage et désinfection des sanitaires',
      'Cuisine et espace de pause : plans de travail, électroménager, vaisselle',
      'Vitres intérieures et cloisons vitrées',
      'Vidage des poubelles et tri',
    ],
    idealFor: ['Sièges sociaux et agences', 'Cabinets et études', 'Banques et assurances', 'ONG et administrations'],
    frequency: ['Quotidienne', 'Hebdomadaire', 'Ponctuelle (grand nettoyage)'],
  },
  {
    slug: 'salles-de-conference',
    audience: 'entreprises',
    title: 'Salles de conférence',
    short: 'Des salles prêtes et impeccables avant et après chaque réunion ou événement.',
    icon: 'conference',
    metaDescription:
      'Nettoyage de salles de conférence et de réunion avant et après vos événements. Équipe expérimentée, produits non toxiques.',
    intro:
      'Vos invités jugent votre organisation dès qu’ils entrent dans la salle. Nous préparons vos salles de réunion et de conférence pour qu’elles soient impeccables, puis nous les remettons en état après l’événement.',
    includes: [
      'Nettoyage des tables, chaises et fauteuils',
      'Dépoussiérage soigné des écrans, projecteurs et équipements',
      'Aspiration et shampouinage des moquettes',
      'Nettoyage des vitres et surfaces vitrées',
      'Remise en ordre complète après l’événement',
      'Désinfection des micros, télécommandes et points de contact',
    ],
    idealFor: ['Salles de réunion d’entreprise', 'Hôtels et centres de conférence', 'Salles de formation', 'Salles d’événements'],
    frequency: ['Avant / après chaque événement', 'Contrat régulier', 'Intervention urgente'],
  },
  {
    slug: 'espaces-publics',
    audience: 'entreprises',
    title: 'Espaces publics',
    short: 'Halls, couloirs, sanitaires et zones d’accueil qui reçoivent du monde.',
    icon: 'public',
    metaDescription:
      'Nettoyage d’espaces publics et de zones à fort passage : halls, couloirs, escaliers, sanitaires. Produits sûrs pour le public.',
    intro:
      'Les lieux qui accueillent du public se salissent vite et doivent rester sûrs pour tous. Nous assurons un nettoyage rigoureux des zones à fort passage, avec des produits non toxiques adaptés à la présence d’enfants, de clients et de visiteurs.',
    includes: [
      'Halls d’accueil, couloirs et escaliers',
      'Sanitaires publics : nettoyage et désinfection approfondis',
      'Lavage des sols toutes surfaces',
      'Vitrines, portes vitrées et miroirs',
      'Zones d’attente : sièges, bancs, comptoirs',
      'Désinfection des rampes, poignées et boutons d’ascenseur',
    ],
    idealFor: ['Commerces et galeries', 'Écoles et universités', 'Lieux de culte', 'Cliniques et salles d’attente'],
    frequency: ['Quotidienne', 'Plusieurs passages par jour', 'Ponctuelle'],
  },
  {
    slug: 'canapes-tapis',
    audience: 'particuliers',
    title: 'Canapés & tapis',
    short: 'Shampouinage en profondeur des canapés, fauteuils, tapis et moquettes.',
    icon: 'sofa',
    metaDescription:
      'Nettoyage de canapés, fauteuils, tapis et moquettes à domicile ou en entreprise. Shampouinage en profondeur, produits non toxiques.',
    intro:
      'Les canapés et les tapis retiennent poussière, taches et odeurs. Nous les nettoyons en profondeur sur place, avec du matériel d’injection-extraction et des produits doux pour les tissus, les enfants et les animaux.',
    includes: [
      'Aspiration en profondeur des tissus',
      'Détachage ciblé (café, boissons, gras, traces)',
      'Shampouinage par injection-extraction',
      'Nettoyage et nourrissage des canapés en cuir',
      'Tapis et moquettes : lavage et désodorisation',
      'Séchage rapide pour réutiliser vos meubles le jour même',
    ],
    idealFor: ['Salons et maisons', 'Bureaux et salles d’attente', 'Hôtels et appartements meublés', 'Restaurants et lounges'],
  },
];

export const carPackages = [
  {
    name: 'Confort',
    price: 15,
    items: [
      'Aspiration intérieur et coffre',
      'Nettoyage intérieur',
      'Nettoyage vitres',
      'Contours de portes',
      'Nettoyage extérieur',
      'Trappe essence',
      'Nettoyage jantes',
      'Parfum',
    ],
  },
  {
    name: 'Premium',
    price: 35,
    featured: true,
    items: [
      'Toute la formule Confort',
      'Traitement hydrophobe vitres',
      'Shampouinage sièges',
      'Shampouinage tapis et moquette',
      'Traitement sièges cuir',
      'Rénovateur plastique intérieur',
      'Brillance pneus',
    ],
  },
  {
    name: 'Prestige',
    price: 65,
    items: [
      'Toute la formule Premium',
      'Nettoyage moteur',
      'Nettoyage châssis',
      'Rénovateur plastique extérieur',
      'Lustrage carrosserie',
    ],
  },
];

export const carExtras: [string, number][] = [
  ['Supplément 4×4', 10],
  ['Nettoyage intérieur simple', 10],
  ['Nettoyage extérieur simple', 10],
  ['Rénovateur plastique intérieur', 10],
  ['Rénovateur plastique extérieur', 10],
  ['Traitement hydrophobe vitres', 10],
  ['Shampouinage sièges', 15],
  ['Traitement sièges cuir', 15],
  ['Shampouinage tapis et moquette', 10],
  ['Nettoyage jantes', 10],
  ['Lustrage carrosserie', 25],
  ['Nettoyage moteur', 15],
  ['Nettoyage châssis', 15],
];

export const reviews = [
  {
    text: 'Merci pour ce travail très bien fait. Je suis vraiment satisfait de votre service et je ne chercherai plus ailleurs. Merci beaucoup !',
    name: 'Yanick Kasongo',
  },
  {
    text: 'Un grand merci pour votre excellent travail ! Je suis très satisfait du service et je recommande Many Wash and Go à tous. Vous pouvez compter sur moi pour revenir !',
    name: 'Tumba Mardochée',
  },
  {
    text: 'Merci pour votre accueil et votre excellent service. Le travail est toujours bien fait et je suis très satisfait. À très bientôt chez Many Wash and Go !',
    name: 'Fiston Mosengo',
  },
  {
    text: 'Service impeccable et très pratique ! L’équipe est venue laver ma voiture directement à la maison, intérieur comme extérieur. Ponctuels, soigneux et très professionnels. Je recommande vivement !',
    name: 'Monick KAYOKO',
  },
  {
    text: 'Ma voiture n’avait jamais été aussi propre : les sièges, les tapis, les jantes, tout brille. Ils sont venus jusqu’à mon bureau, je n’ai rien eu à faire. Excellent rapport qualité-prix, je reviendrai sans hésiter !',
    name: 'Claude Yandibu',
  },
];
