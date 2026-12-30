import type { GammeId, GiftBox, RibbonColor } from '../data/catalog';

export interface PreorderFormState {
  nom: string;
  telephone: string;
  ville: string;
  boxId: string;
  gamme: GammeId;
  quantite: number;
  occasion: string;
  prenom: string;
  messageVoeux: string;
  ruban: RibbonColor;
  options: string[];
  dateLivraison: string;
  acompte: 30 | 50;
  souvenir: string;
}

export function formatFrenchDate(isoDate: string): string {
  if (!isoDate) {
    return '';
  }
  const parts = isoDate.split('-');
  if (parts.length !== 3) {
    return isoDate;
  }
  const [year, month, day] = parts;
  return `${day}/${month}/${year}`;
}

export function computeOrderAmounts(
  selectedBox: GiftBox | undefined,
  quantite: number,
  acomptePercent: 30 | 50
) {
  const safeQty = Number.isFinite(quantite) && quantite >= 1 ? Math.floor(quantite) : 1;
  const unitPrice = selectedBox ? selectedBox.price : 0;
  const subtotal = unitPrice * safeQty;
  const depositAmount = selectedBox ? Math.round((subtotal * acomptePercent) / 100) : 0;
  const remainingAmount = selectedBox ? subtotal - depositAmount : 0;

  return {
    safeQty,
    unitPrice,
    subtotal,
    depositAmount,
    remainingAmount,
  };
}

export function buildWhatsAppMessage(
  form: PreorderFormState,
  selectedBox: GiftBox | undefined
): string {
  const { safeQty, depositAmount, remainingAmount } = computeOrderAmounts(
    selectedBox,
    form.quantite,
    form.acompte
  );

  const lines: string[] = [
    'Bonjour Dreams Gift, je souhaite précommander une box.',
  ];

  const nom = form.nom.trim();
  const telephone = form.telephone.trim();
  const ville = form.ville.trim();
  const occasion = form.occasion.trim();
  const prenom = form.prenom.trim();
  const messageVoeux = form.messageVoeux.trim();
  const souvenir = form.souvenir.trim();

  if (nom) {
    lines.push(`Nom : ${nom}`);
  }
  if (telephone) {
    lines.push(`Téléphone : ${telephone}`);
  }
  if (ville) {
    lines.push(`Ville de livraison : ${ville}`);
  }
  if (selectedBox) {
    lines.push(`Box : ${selectedBox.name} (dès ${selectedBox.price} DH)`);
  }
  if (form.gamme) {
    lines.push(`Gamme : ${form.gamme}`);
  }
  if (safeQty >= 1) {
    lines.push(`Quantité : ${safeQty}`);
  }
  if (occasion) {
    lines.push(`Occasion : ${occasion}`);
  }
  if (prenom) {
    lines.push(`Prénom à écrire : ${prenom}`);
  }
  if (messageVoeux) {
    lines.push(`Message de vœux : ${messageVoeux}`);
  }
  if (form.ruban) {
    lines.push(`Ruban : ${form.ruban}`);
  }
  if (form.options.length > 0) {
    lines.push(`Options : ${form.options.join(', ')}`);
  }
  if (form.dateLivraison) {
    lines.push(`Date de livraison souhaitée : ${formatFrenchDate(form.dateLivraison)}`);
  }
  if (selectedBox) {
    lines.push(`Acompte choisi : ${form.acompte} % (soit ${depositAmount} DH)`);
    lines.push(`Reste à la livraison : ${remainingAmount} DH`);
  }
  if (souvenir) {
    lines.push(`Souvenir / précisions : ${souvenir}`);
  }

  return lines.join('\n');
}

export function buildWhatsAppUrl(whatsappNumber: string, message: string): string {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
