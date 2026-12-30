import {
  CARD_PREVIEW_IMAGE,
  RIBBON_OPTIONS,
  type GammeId,
  type RibbonColor,
} from '../data/catalog';
import { SafeImage } from './SafeImage';

interface GreetingCardPreviewProps {
  prenom: string;
  message: string;
  occasion: string;
  ruban: RibbonColor;
  gamme: GammeId;
  boxName?: string;
}

export function GreetingCardPreview({
  prenom,
  message,
  occasion,
  ruban,
  gamme,
  boxName,
}: GreetingCardPreviewProps) {
  const ribbonObj =
    RIBBON_OPTIONS.find((opt) => opt.value === ruban) || RIBBON_OPTIONS[0];
  const displayPrenom = prenom.trim() || 'Sara';
  const displayMessage =
    message.trim() ||
    'Pour ces petits instants précieux que nous n’oublierons jamais. Merci d’être toi.';
  const isLuxe = gamme === 'Luxe';

  return (
    <div className="overflow-hidden rounded-[22px] bg-[#F9EEF1] p-4 sm:p-6">
      <div className="relative overflow-hidden rounded-[18px] bg-[#3B0F20]">
        <SafeImage
          src={CARD_PREVIEW_IMAGE}
          alt="Coffret cadeau préparé avec un ruban en satin"
          fallbackLabel="DREAMS Gift"
          className="h-52 w-full object-cover opacity-80 sm:h-60"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#2E111B]/80 via-[#2E111B]/30 to-transparent"
        />

        <div className="relative -mt-20 px-4 pb-5 sm:px-6 sm:pb-6">
          <div
            className={`relative mx-auto overflow-hidden rounded-[16px] p-6 text-center shadow-[0_14px_32px_rgba(46,17,27,0.22)] transition-colors duration-200 ${
              isLuxe
                ? 'bg-[#3B0F20] text-[#FDF8F5] ring-1 ring-[#E5C178]/50'
                : 'bg-[#FFFDFC] text-[#2E2226] ring-1 ring-[#EBD6DD]'
            }`}
          >
            {/* Bande ruban en haut de la carte */}
            <div
              aria-hidden="true"
              className="mx-auto mb-4 h-1.5 w-16 rounded-full"
              style={{
                backgroundColor: ribbonObj.swatch,
                border: ribbonObj.border ? `1px solid ${ribbonObj.border}` : undefined,
              }}
            />

            <p
              className={`text-[11px] font-medium uppercase tracking-[0.18em] ${
                isLuxe ? 'text-[#E5C178]' : 'text-[#7A1F3D]'
              }`}
            >
              {occasion.trim() || 'Pour toi'}
            </p>

            <p
              className={`mt-2 font-serif text-3xl font-semibold italic leading-tight sm:text-[34px] ${
                isLuxe ? 'text-[#E5C178]' : 'text-[#7A1F3D]'
              }`}
            >
              {displayPrenom}
            </p>

            <p
              className={`mx-auto mt-3 max-w-xs whitespace-pre-line text-sm leading-relaxed ${
                isLuxe ? 'text-[#F5E6EA]' : 'text-[#5A474D]'
              }`}
            >
              {displayMessage}
            </p>

            <div
              className={`mt-5 border-t pt-3 text-xs ${
                isLuxe
                  ? 'border-[#E5C178]/25 text-[#E5C178]/90'
                  : 'border-[#F0DFE4] text-[#665359]'
              }`}
            >
              <span className="font-serif font-semibold">DREAMS Gift</span>
              {boxName && (
                <>
                  <span className="mx-1.5" aria-hidden="true">
                    ·
                  </span>
                  <span>{boxName}</span>
                </>
              )}
              <span className="mx-1.5" aria-hidden="true">
                ·
              </span>
              <span>Ruban {ruban.toLowerCase()}</span>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-3 text-center text-xs text-[#665359]">
        Aperçu en direct de votre carte de vœux glissée dans la box.
      </p>
    </div>
  );
}
