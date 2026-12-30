import { useMemo, useState, type ChangeEvent, type MouseEvent } from 'react';
import { Check, Copy, MessageCircle } from 'lucide-react';
import {
  COLLECTIONS,
  GAMMES,
  GIFT_BOXES,
  OCCASIONS,
  PERSONALIZATION_OPTIONS,
  RIBBON_OPTIONS,
  type GammeId,
  type RibbonColor,
} from '../data/catalog';
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  computeOrderAmounts,
  type PreorderFormState,
} from '../utils/whatsapp';
import { GreetingCardPreview } from './GreetingCardPreview';
import { Reveal } from './Reveal';

interface PreorderSectionProps {
  whatsappNumber: string;
  form: PreorderFormState;
  onFormChange: (patch: Partial<PreorderFormState>) => void;
  onToggleOption: (option: string) => void;
}

type ErrorFields = Partial<Record<'nom' | 'telephone' | 'ville' | 'boxId', string>>;

const inputBaseClass =
  'w-full min-h-[44px] rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#2E2226] placeholder:text-[#968087] transition-colors focus:border-[#7A1F3D] focus:outline-none focus:ring-2 focus:ring-[#7A1F3D]/15';

export function PreorderSection({
  whatsappNumber,
  form,
  onFormChange,
  onToggleOption,
}: PreorderSectionProps) {
  const [errors, setErrors] = useState<ErrorFields>({});
  const [copied, setCopied] = useState(false);

  const selectedBox = useMemo(
    () => GIFT_BOXES.find((box) => box.id === form.boxId),
    [form.boxId]
  );

  const amounts = useMemo(
    () => computeOrderAmounts(selectedBox, form.quantite, form.acompte),
    [selectedBox, form.quantite, form.acompte]
  );

  const whatsappMessage = useMemo(
    () => buildWhatsAppMessage(form, selectedBox),
    [form, selectedBox]
  );

  const whatsappUrl = useMemo(
    () => buildWhatsAppUrl(whatsappNumber, whatsappMessage),
    [whatsappNumber, whatsappMessage]
  );

  const clearError = (field: keyof ErrorFields) => {
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleQuantityChange = (e: ChangeEvent<HTMLInputElement>) => {
    const raw = parseInt(e.target.value, 10);
    onFormChange({ quantite: Number.isNaN(raw) || raw < 1 ? 1 : raw });
  };

  const validate = (): boolean => {
    const nextErrors: ErrorFields = {};

    if (!form.nom.trim()) {
      nextErrors.nom = 'Veuillez indiquer votre nom.';
    }
    if (!form.telephone.trim()) {
      nextErrors.telephone = 'Veuillez indiquer votre numéro de téléphone.';
    }
    if (!form.ville.trim()) {
      nextErrors.ville = 'Veuillez préciser votre ville de livraison.';
    }
    if (!form.boxId) {
      nextErrors.boxId = 'Veuillez choisir une box dans la liste.';
    }

    setErrors(nextErrors);

    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      const target = document.getElementById(`field-${firstInvalid}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        target.focus({ preventScroll: true });
      }
      return false;
    }

    return true;
  };

  const handleWhatsAppClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!validate()) {
      e.preventDefault();
    }
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = whatsappMessage;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2400);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const minDate = useMemo(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }, []);

  return (
    <section id="personnaliser" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#7A1F3D] sm:text-4xl">
              Précommandez votre box
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#665359]">
              Personnalisez chaque détail ci-dessous : l’aperçu de votre carte,
              le récapitulatif et le message WhatsApp se mettent à jour en
              direct.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Colonne gauche : Aperçu carte de vœux (sticky desktop) */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <Reveal>
              <GreetingCardPreview
                prenom={form.prenom}
                message={form.messageVoeux}
                occasion={form.occasion}
                ruban={form.ruban}
                gamme={form.gamme}
                boxName={selectedBox?.name}
              />

              {/* Récapitulatif rapide visible sur desktop sous la carte */}
              <div className="mt-6 hidden rounded-[20px] bg-white p-6 ring-1 ring-[#F0DFE4] lg:block">
                <h3 className="font-serif text-xl font-semibold text-[#7A1F3D]">
                  Récapitulatif en direct
                </h3>
                <SummaryDetails
                  selectedBoxName={selectedBox?.name}
                  unitPrice={amounts.unitPrice}
                  safeQty={amounts.safeQty}
                  subtotal={amounts.subtotal}
                  gamme={form.gamme}
                  acompte={form.acompte}
                  depositAmount={amounts.depositAmount}
                  remainingAmount={amounts.remainingAmount}
                />
              </div>
            </Reveal>
          </div>

          {/* Colonne droite : Formulaire complet + récap mobile + WhatsApp */}
          <div className="lg:col-span-7">
            <Reveal delayMs={60}>
              <form
                noValidate
                onSubmit={(e) => e.preventDefault()}
                className="space-y-6 rounded-[22px] bg-white p-5 shadow-[0_8px_30px_rgba(122,31,61,0.05)] ring-1 ring-[#F0DFE4] sm:p-8"
              >
                {/* Coordonnées */}
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#7A1F3D]">
                    Vos coordonnées
                  </h3>
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="field-nom"
                        className="mb-1.5 block text-sm font-medium text-[#2E2226]"
                      >
                        Votre nom <span className="text-[#7A1F3D]">*</span>
                      </label>
                      <input
                        id="field-nom"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Ex. Salma Benali"
                        value={form.nom}
                        aria-invalid={Boolean(errors.nom)}
                        aria-describedby={errors.nom ? 'error-nom' : undefined}
                        onChange={(e) => {
                          onFormChange({ nom: e.target.value });
                          clearError('nom');
                        }}
                        className={`${inputBaseClass} ${
                          errors.nom ? 'border-[#B42318]' : 'border-[#E6D5DA]'
                        }`}
                      />
                      {errors.nom && (
                        <p
                          id="error-nom"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-[#B42318]"
                        >
                          {errors.nom}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="field-telephone"
                        className="mb-1.5 block text-sm font-medium text-[#2E2226]"
                      >
                        Votre téléphone{' '}
                        <span className="text-[#7A1F3D]">*</span>
                      </label>
                      <input
                        id="field-telephone"
                        type="tel"
                        required
                        autoComplete="tel"
                        placeholder="Ex. 06 12 34 56 78"
                        value={form.telephone}
                        aria-invalid={Boolean(errors.telephone)}
                        aria-describedby={
                          errors.telephone ? 'error-telephone' : undefined
                        }
                        onChange={(e) => {
                          onFormChange({ telephone: e.target.value });
                          clearError('telephone');
                        }}
                        className={`${inputBaseClass} ${
                          errors.telephone
                            ? 'border-[#B42318]'
                            : 'border-[#E6D5DA]'
                        }`}
                      />
                      {errors.telephone && (
                        <p
                          id="error-telephone"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-[#B42318]"
                        >
                          {errors.telephone}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="field-ville"
                        className="mb-1.5 block text-sm font-medium text-[#2E2226]"
                      >
                        Ville de livraison{' '}
                        <span className="text-[#7A1F3D]">*</span>
                      </label>
                      <input
                        id="field-ville"
                        type="text"
                        required
                        autoComplete="address-level2"
                        placeholder="Ex. Rabat, Salé, Casablanca, Marrakech..."
                        value={form.ville}
                        aria-invalid={Boolean(errors.ville)}
                        aria-describedby={
                          errors.ville ? 'error-ville' : undefined
                        }
                        onChange={(e) => {
                          onFormChange({ ville: e.target.value });
                          clearError('ville');
                        }}
                        className={`${inputBaseClass} ${
                          errors.ville ? 'border-[#B42318]' : 'border-[#E6D5DA]'
                        }`}
                      />
                      {errors.ville && (
                        <p
                          id="error-ville"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-[#B42318]"
                        >
                          {errors.ville}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <hr className="border-[#F2E3E8]" />

                {/* Choix de la box & gamme */}
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#7A1F3D]">
                    Votre coffret
                  </h3>
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="field-boxId"
                        className="mb-1.5 block text-sm font-medium text-[#2E2226]"
                      >
                        Box choisie <span className="text-[#7A1F3D]">*</span>
                      </label>
                      <select
                        id="field-boxId"
                        required
                        value={form.boxId}
                        aria-invalid={Boolean(errors.boxId)}
                        aria-describedby={
                          errors.boxId ? 'error-boxId' : undefined
                        }
                        onChange={(e) => {
                          onFormChange({ boxId: e.target.value });
                          clearError('boxId');
                        }}
                        className={`${inputBaseClass} ${
                          errors.boxId ? 'border-[#B42318]' : 'border-[#E6D5DA]'
                        }`}
                      >
                        <option value="">— Sélectionner une box —</option>
                        {COLLECTIONS.map((col) => (
                          <optgroup key={col.id} label={col.label}>
                            {GIFT_BOXES.filter(
                              (box) => box.collection === col.id
                            ).map((box) => (
                              <option key={box.id} value={box.id}>
                                {box.name} — Dès {box.price} DH
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                      {errors.boxId && (
                        <p
                          id="error-boxId"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-[#B42318]"
                        >
                          {errors.boxId}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="field-quantite"
                        className="mb-1.5 block text-sm font-medium text-[#2E2226]"
                      >
                        Quantité
                      </label>
                      <input
                        id="field-quantite"
                        type="number"
                        min={1}
                        step={1}
                        value={form.quantite}
                        onChange={handleQuantityChange}
                        className={`${inputBaseClass} border-[#E6D5DA] tabular-nums`}
                      />
                    </div>
                  </div>

                  {/* Gamme (radio) */}
                  <fieldset className="mt-5">
                    <legend className="mb-2 text-sm font-medium text-[#2E2226]">
                      Gamme
                    </legend>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {GAMMES.map((g) => {
                        const checked = form.gamme === g.id;
                        return (
                          <label
                            key={g.id}
                            className={`flex min-h-[54px] cursor-pointer flex-col justify-center rounded-xl border px-3.5 py-2.5 transition-colors ${
                              checked
                                ? g.variant === 'luxe'
                                  ? 'border-[#3B0F20] bg-[#3B0F20] text-[#E5C178]'
                                  : 'border-[#7A1F3D] bg-[#7A1F3D] text-white'
                                : 'border-[#E6D5DA] bg-[#FCF8F7] text-[#2E2226] hover:border-[#7A1F3D]/50 hover:bg-[#F9EEF1]'
                            }`}
                          >
                            <input
                              type="radio"
                              name="gamme"
                              value={g.id}
                              checked={checked}
                              onChange={() =>
                                onFormChange({ gamme: g.id as GammeId })
                              }
                              className="sr-only"
                            />
                            <span className="text-sm font-semibold">
                              {g.title}
                            </span>
                            <span
                              className={`text-xs ${
                                checked
                                  ? g.variant === 'luxe'
                                    ? 'text-[#E5C178]/90'
                                    : 'text-white/85'
                                  : 'text-[#665359]'
                              }`}
                            >
                              {g.priceRange}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="field-occasion"
                        className="mb-1.5 block text-sm font-medium text-[#2E2226]"
                      >
                        Occasion
                      </label>
                      <select
                        id="field-occasion"
                        value={form.occasion}
                        onChange={(e) =>
                          onFormChange({ occasion: e.target.value })
                        }
                        className={`${inputBaseClass} border-[#E6D5DA]`}
                      >
                        <option value="">— Préciser si vous le souhaitez —</option>
                        {OCCASIONS.map((occ) => (
                          <option key={occ} value={occ}>
                            {occ}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="field-date"
                        className="mb-1.5 block text-sm font-medium text-[#2E2226]"
                      >
                        Date de livraison souhaitée
                      </label>
                      <input
                        id="field-date"
                        type="date"
                        min={minDate}
                        value={form.dateLivraison}
                        onChange={(e) =>
                          onFormChange({ dateLivraison: e.target.value })
                        }
                        className={`${inputBaseClass} border-[#E6D5DA]`}
                      />
                    </div>
                  </div>
                </div>

                <hr className="border-[#F2E3E8]" />

                {/* Personnalisation */}
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#7A1F3D]">
                    Personnalisation
                  </h3>
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="field-prenom"
                        className="mb-1.5 block text-sm font-medium text-[#2E2226]"
                      >
                        Prénom à écrire sur la boîte / carte
                      </label>
                      <input
                        id="field-prenom"
                        type="text"
                        placeholder="Ex. Sara, Youssef, Lina..."
                        value={form.prenom}
                        onChange={(e) =>
                          onFormChange({ prenom: e.target.value })
                        }
                        className={`${inputBaseClass} border-[#E6D5DA]`}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="field-ruban"
                        className="mb-1.5 block text-sm font-medium text-[#2E2226]"
                      >
                        Couleur du ruban
                      </label>
                      <select
                        id="field-ruban"
                        value={form.ruban}
                        onChange={(e) =>
                          onFormChange({ ruban: e.target.value as RibbonColor })
                        }
                        className={`${inputBaseClass} border-[#E6D5DA]`}
                      >
                        {RIBBON_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="field-message"
                        className="mb-1.5 block text-sm font-medium text-[#2E2226]"
                      >
                        Message de vœux
                      </label>
                      <textarea
                        id="field-message"
                        rows={3}
                        placeholder="Écrivez le mot qui sera imprimé sur la carte..."
                        value={form.messageVoeux}
                        onChange={(e) =>
                          onFormChange({ messageVoeux: e.target.value })
                        }
                        className={`${inputBaseClass} min-h-[92px] resize-y border-[#E6D5DA]`}
                      />
                    </div>
                  </div>

                  {/* Options à cocher */}
                  <fieldset className="mt-5">
                    <legend className="mb-2.5 text-sm font-medium text-[#2E2226]">
                      Options de personnalisation
                    </legend>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {PERSONALIZATION_OPTIONS.map((opt) => {
                        const isChecked = form.options.includes(opt);
                        return (
                          <label
                            key={opt}
                            className={`flex min-h-[46px] cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-sm transition-colors ${
                              isChecked
                                ? 'border-[#7A1F3D] bg-[#F9EEF1] font-medium text-[#5E162E]'
                                : 'border-[#E6D5DA] bg-white text-[#2E2226] hover:bg-[#FCF8F7]'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => onToggleOption(opt)}
                              className="h-4 w-4 rounded border-[#C9AEB6] accent-[#7A1F3D]"
                            />
                            <span>{opt}</span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  {/* Acompte */}
                  <fieldset className="mt-5">
                    <legend className="mb-2.5 text-sm font-medium text-[#2E2226]">
                      Acompte souhaité
                    </legend>
                    <div className="grid grid-cols-2 gap-3">
                      {([30, 50] as const).map((percent) => {
                        const isChecked = form.acompte === percent;
                        return (
                          <label
                            key={percent}
                            className={`flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold tabular-nums transition-colors ${
                              isChecked
                                ? 'border-[#7A1F3D] bg-[#7A1F3D] text-white'
                                : 'border-[#E6D5DA] bg-[#FCF8F7] text-[#2E2226] hover:bg-[#F9EEF1]'
                            }`}
                          >
                            <input
                              type="radio"
                              name="acompte"
                              value={percent}
                              checked={isChecked}
                              onChange={() => onFormChange({ acompte: percent })}
                              className="sr-only"
                            />
                            <span>{percent} %</span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div className="mt-5">
                    <label
                      htmlFor="field-souvenir"
                      className="mb-1.5 block text-sm font-medium text-[#2E2226]"
                    >
                      Le souvenir ou les précisions à partager
                    </label>
                    <textarea
                      id="field-souvenir"
                      rows={3}
                      placeholder="Couleurs préférées, parfum souhaité, anecdote ou précision pour la livraison..."
                      value={form.souvenir}
                      onChange={(e) =>
                        onFormChange({ souvenir: e.target.value })
                      }
                      className={`${inputBaseClass} min-h-[92px] resize-y border-[#E6D5DA]`}
                    />
                  </div>
                </div>

                {/* Récapitulatif sur mobile / tablette */}
                <div className="rounded-[18px] bg-[#F9EEF1] p-5 lg:hidden">
                  <h3 className="font-serif text-xl font-semibold text-[#7A1F3D]">
                    Récapitulatif en direct
                  </h3>
                  <SummaryDetails
                    selectedBoxName={selectedBox?.name}
                    unitPrice={amounts.unitPrice}
                    safeQty={amounts.safeQty}
                    subtotal={amounts.subtotal}
                    gamme={form.gamme}
                    acompte={form.acompte}
                    depositAmount={amounts.depositAmount}
                    remainingAmount={amounts.remainingAmount}
                  />
                </div>

                <hr className="border-[#F2E3E8]" />

                {/* Aperçu message WhatsApp + actions */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-serif text-xl font-semibold text-[#7A1F3D]">
                      Aperçu de votre message WhatsApp
                    </h3>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full border border-[#DFC6CE] bg-white px-4 py-2 text-xs font-semibold text-[#7A1F3D] transition-colors hover:bg-[#F9EEF1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1F3D]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                          <span>Message copié</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copier le message</span>
                        </>
                      )}
                    </button>
                  </div>

                  <pre className="mt-3 max-h-72 overflow-auto whitespace-pre-wrap break-words rounded-[16px] bg-[#FCF8F7] p-4 font-sans text-sm leading-relaxed text-[#2E2226] ring-1 ring-[#EAD8DE]">
                    {whatsappMessage}
                  </pre>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleWhatsAppClick}
                    className="mt-5 inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-6 py-3.5 text-center text-base font-semibold text-white shadow-[0_8px_24px_rgba(37,211,102,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1FB858] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1FB858]"
                  >
                    <MessageCircle className="h-5 w-5 shrink-0" strokeWidth={2.2} />
                    <span>Envoyer ma précommande sur WhatsApp</span>
                  </a>

                  <p className="mt-3 text-center text-xs leading-relaxed text-[#665359]">
                    Le lien ouvre WhatsApp avec votre message déjà prêt. Aucun
                    paiement ne se fait sur cette page.
                  </p>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

interface SummaryDetailsProps {
  selectedBoxName?: string;
  unitPrice: number;
  safeQty: number;
  subtotal: number;
  gamme: GammeId;
  acompte: 30 | 50;
  depositAmount: number;
  remainingAmount: number;
}

function SummaryDetails({
  selectedBoxName,
  unitPrice,
  safeQty,
  subtotal,
  gamme,
  acompte,
  depositAmount,
  remainingAmount,
}: SummaryDetailsProps) {
  return (
    <div className="mt-4 space-y-3 text-sm">
      <div className="flex items-start justify-between gap-4">
        <span className="text-[#665359]">Box choisie</span>
        <span className="text-right font-semibold text-[#2E2226]">
          {selectedBoxName || 'Aucune box sélectionnée'}
        </span>
      </div>

      <div className="flex items-center justify-between gap-4">
        <span className="text-[#665359]">Gamme</span>
        <span className="font-medium text-[#2E2226]">{gamme}</span>
      </div>

      <div className="flex items-center justify-between gap-4">
        <span className="text-[#665359]">Prix de départ × quantité</span>
        <span className="font-medium tabular-nums text-[#2E2226]">
          {selectedBoxName ? `${unitPrice} DH × ${safeQty} = ${subtotal} DH` : '—'}
        </span>
      </div>

      <div className="border-t border-[#E6D1D8] pt-3">
        <div className="flex items-center justify-between gap-4">
          <span className="font-medium text-[#7A1F3D]">
            Acompte choisi ({acompte} %)
          </span>
          <span className="text-base font-bold tabular-nums text-[#7A1F3D]">
            {selectedBoxName ? `${depositAmount} DH` : '—'}
          </span>
        </div>

        <div className="mt-2 flex items-center justify-between gap-4">
          <span className="text-[#665359]">Reste à payer à la livraison</span>
          <span className="font-semibold tabular-nums text-[#2E2226]">
            {selectedBoxName ? `${remainingAmount} DH` : '—'}
          </span>
        </div>
      </div>

      <p className="border-t border-[#E6D1D8] pt-3 text-xs leading-relaxed text-[#665359]">
        Le prix final est confirmé sur WhatsApp selon la personnalisation et la
        livraison. Aucun paiement ne se fait sur cette page.
      </p>
    </div>
  );
}
