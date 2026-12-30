export type CollectionId = 'femmes' | 'hommes' | 'enfants';
export type FilterId = 'toutes' | CollectionId;
export type GammeId = 'Classique' | 'Premium' | 'Luxe';
export type RibbonColor = 'Bordeaux' | 'Rose poudré' | 'Doré' | 'Blanc' | 'Autre';

export interface GiftBox {
  id: string;
  name: string;
  collection: CollectionId;
  collectionLabel: string;
  price: number;
  description: string;
  image: string;
  alt: string;
}

export interface GammeInfo {
  id: GammeId;
  title: GammeId;
  priceRange: string;
  subtitle: string;
  details: string[];
  variant: 'classic' | 'premium' | 'luxe';
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface RibbonOption {
  value: RibbonColor;
  label: string;
  swatch: string;
  border?: string;
}

export const HERO_IMAGE =
  'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=1200&auto=format&fit=crop&q=85';

export const CARD_PREVIEW_IMAGE =
  'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=900&auto=format&fit=crop&q=80';

export const COLLECTIONS: { id: CollectionId; label: string }[] = [
  { id: 'femmes', label: 'Femmes' },
  { id: 'hommes', label: 'Hommes' },
  { id: 'enfants', label: 'Enfants' },
];

export const GAMMES: GammeInfo[] = [
  {
    id: 'Classique',
    title: 'Classique',
    priceRange: '200 à 300 DH',
    subtitle: 'L’attention délicate et personnalisée',
    details: [
      'Coffret rigide en carton épais',
      'Papier de soie et ruban assorti',
      'Carte de vœux avec prénom',
    ],
    variant: 'classic',
  },
  {
    id: 'Premium',
    title: 'Premium',
    priceRange: '400 à 700 DH',
    subtitle: 'L’équilibre parfait entre élégance et générosité',
    details: [
      'Sélection enrichie d’articles soignés',
      'Finitions bordeaux et détails raffinés',
      'Photo de validation avant fermeture',
    ],
    variant: 'premium',
  },
  {
    id: 'Luxe',
    title: 'Luxe',
    priceRange: 'À partir de 800 DH',
    subtitle: 'Une présentation d’exception aux finitions dorées',
    details: [
      'Pièces signatures et chocolats fins',
      'Fermeture ruban satin et touche dorée',
      'Personnalisation complète sur mesure',
    ],
    variant: 'luxe',
  },
];

export const GIFT_BOXES: GiftBox[] = [
  // FEMMES
  {
    id: 'self-care-box',
    name: 'Self-Care Box',
    collection: 'femmes',
    collectionLabel: 'Femmes',
    price: 249,
    description:
      'Soins de beauté, masque visage, crème hydratante, bougie parfumée, chocolats.',
    image:
      'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?w=800&h=600&auto=format&fit=crop&q=80',
    alt: 'Bougie parfumée allumée dans une ambiance chaleureuse et apaisante pour la Self-Care Box',
  },
  {
    id: 'luxury-woman-box',
    name: 'Luxury Woman Box',
    collection: 'femmes',
    collectionLabel: 'Femmes',
    price: 499,
    description:
      'Parfum, bijou, accessoire élégant, chocolats premium, carte personnalisée.',
    image:
      'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&h=600&auto=format&fit=crop&q=80',
    alt: 'Flacon de parfum élégant noir et doré devant une fleur bordeaux pour la Luxury Woman Box',
  },
  {
    id: 'sweet-moments-box',
    name: 'Sweet Moments Box',
    collection: 'femmes',
    collectionLabel: 'Femmes',
    price: 199,
    description:
      'Tasse personnalisée, thé ou café, biscuits et chocolats, bougie.',
    image:
      'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&h=600&auto=format&fit=crop&q=80',
    alt: 'Biscuits fondants aux pépites de chocolat noir pour la Sweet Moments Box',
  },
  {
    id: 'love-happiness-box',
    name: 'Love & Happiness Box',
    collection: 'femmes',
    collectionLabel: 'Femmes',
    price: 299,
    description:
      'Roses, chocolats, bijou, lettre personnalisée, cadeau surprise.',
    image:
      'https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=800&h=600&auto=format&fit=crop&q=80',
    alt: 'Bouquet de roses rouge profond et bordeaux pour la Love & Happiness Box',
  },

  // HOMMES
  {
    id: 'gentleman-box',
    name: 'Gentleman Box',
    collection: 'hommes',
    collectionLabel: 'Hommes',
    price: 249,
    description: 'Soins pour homme, accessoires élégants, chocolats.',
    image:
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&h=600&auto=format&fit=crop&q=80',
    alt: 'Silhouette masculine élégante en costume et montre classique pour la Gentleman Box',
  },
  {
    id: 'executive-box',
    name: 'Executive Box',
    collection: 'hommes',
    collectionLabel: 'Hommes',
    price: 499,
    description: 'Montre ou accessoire premium, carnet, chocolats premium.',
    image:
      'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&h=600&auto=format&fit=crop&q=80',
    alt: 'Montre minimaliste élégante à bracelet en cuir pour l’Executive Box',
  },
  {
    id: 'coffee-lover-box',
    name: 'Coffee Lover Box',
    collection: 'hommes',
    collectionLabel: 'Hommes',
    price: 199,
    description: 'Café de qualité, tasse personnalisée, biscuits et chocolats.',
    image:
      'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&h=600&auto=format&fit=crop&q=80',
    alt: 'Café moulu, grains torréfiés et tasse de latte pour la Coffee Lover Box',
  },
  {
    id: 'artisan-box',
    name: 'Artisan Box',
    collection: 'hommes',
    collectionLabel: 'Hommes',
    price: 299,
    description: 'Produits artisanaux marocains, accessoire en cuir, douceurs.',
    image:
      'https://images.unsplash.com/photo-1627123424574-724758594e93?w=800&h=600&auto=format&fit=crop&q=80',
    alt: 'Accessoire en cuir marron artisanal patiné pour l’Artisan Box',
  },

  // ENFANTS
  {
    id: 'little-artist-box',
    name: 'Little Artist Box',
    collection: 'enfants',
    collectionLabel: 'Enfants',
    price: 149,
    description:
      'Cahier de coloriage, crayons de couleur, stickers, petite peluche, bonbons.',
    image:
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&h=600&auto=format&fit=crop&q=80',
    alt: 'Pinceaux et peintures colorées pour la Little Artist Box',
  },
  {
    id: 'little-princess-box',
    name: 'Little Princess Box',
    collection: 'enfants',
    collectionLabel: 'Enfants',
    price: 199,
    description:
      'Petite peluche, accessoires cheveux, bracelet, chocolats, carte personnalisée.',
    image:
      'https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=800&h=600&auto=format&fit=crop&q=80',
    alt: 'Peluche ourson douce avec couverture crème pour la Little Princess Box',
  },
  {
    id: 'little-explorer-box',
    name: 'Little Explorer Box',
    collection: 'enfants',
    collectionLabel: 'Enfants',
    price: 199,
    description:
      'Jouet ou figurine, jeu éducatif, puzzle, bonbons, accessoire surprise.',
    image:
      'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=800&h=600&auto=format&fit=crop&q=80',
    alt: 'Train en bois coloré et figurines ludiques pour la Little Explorer Box',
  },
  {
    id: 'baby-welcome-box',
    name: 'Baby Welcome Box',
    collection: 'enfants',
    collectionLabel: 'Enfants',
    price: 249,
    description:
      'Vêtements bébé, doudou, chaussettes, couverture, carte de bienvenue.',
    image:
      'https://images.unsplash.com/photo-1522771930-78848d9293e8?w=800&h=600&auto=format&fit=crop&q=80',
    alt: 'Bébé en tenue douillette à oreilles d’ourson pour la Baby Welcome Box',
  },
];

export const OCCASIONS = [
  'Anniversaire',
  'Mariage',
  'Naissance',
  'Remerciement',
  'Diplôme / Réussite',
  'Autre',
];

export const RIBBON_OPTIONS: RibbonOption[] = [
  { value: 'Bordeaux', label: 'Bordeaux', swatch: '#7A1F3D' },
  { value: 'Rose poudré', label: 'Rose poudré', swatch: '#E7B6C4' },
  { value: 'Doré', label: 'Doré', swatch: '#D4AF6A' },
  { value: 'Blanc', label: 'Blanc', swatch: '#FFFFFF', border: '#E4D4D9' },
  { value: 'Autre', label: 'Autre', swatch: '#8E747C' },
];

export const PERSONALIZATION_OPTIONS = [
  'Photos imprimées',
  'QR code voix ou vidéo',
  'Gravure d’un accessoire',
  'Carte personnalisée',
];

export const STEPS = [
  {
    number: '1',
    title: 'Racontez',
    description:
      'Dites-nous pour qui est la box, quel souvenir vous partagez et quel message vous voulez laisser.',
  },
  {
    number: '2',
    title: 'Validez',
    description:
      'Réservez avec un acompte de 30 à 50 %. Avant la fermeture, vous recevez une photo de votre box.',
  },
  {
    number: '3',
    title: 'Offrez',
    description:
      'La box part en livraison, prête à offrir. Vous payez le reste à la réception.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Quand vais-je payer ?',
    answer:
      'Vous versez un acompte de 30 à 50 % pour réserver, puis le reste à la livraison.',
  },
  {
    question: 'Puis-je voir la box avant l’envoi ?',
    answer:
      'Oui, nous vous envoyons une photo de validation avant de fermer la box.',
  },
  {
    question: 'Où livrez-vous ?',
    answer:
      'Partout au Maroc, chez vous ou directement chez la personne à qui vous offrez la box.',
  },
  {
    question: 'Le prix affiché est-il définitif ?',
    answer:
      'C’est un prix de départ ; le prix final est confirmé sur WhatsApp selon la personnalisation et la livraison.',
  },
];
