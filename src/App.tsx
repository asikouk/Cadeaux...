import { useState } from 'react';
import { ArrowRight, Camera, ShieldCheck, Truck } from 'lucide-react';
import {
  GAMMES,
  HERO_IMAGE,
  STEPS,
  type FilterId,
  type GammeId,
  type GiftBox,
} from './data/catalog';
import { Header } from './components/Header';
import { CatalogSection } from './components/CatalogSection';
import { PreorderSection } from './components/PreorderSection';
import { FaqSection } from './components/FaqSection';
import { SafeImage } from './components/SafeImage';
import { Reveal } from './components/Reveal';
import type { PreorderFormState } from './utils/whatsapp';

export const WHATSAPP_NUMBER = '212619407433';

const INITIAL_FORM_STATE: PreorderFormState = {
  nom: '',
  telephone: '',
  ville: '',
  boxId: '',
  gamme: 'Classique',
  quantite: 1,
  occasion: '',
  prenom: '',
  messageVoeux: '',
  ruban: 'Bordeaux',
  options: ['Carte personnalisée'],
  dateLivraison: '',
  acompte: 30,
  souvenir: '',
};

const GUARANTEES = [
  {
    icon: Truck,
    label: 'Livraison partout au Maroc',
  },
  {
    icon: Camera,
    label: 'Photo de validation avant fermeture',
  },
  {
    icon: ShieldCheck,
    label: 'Acompte de 30 à 50 %, reste à la livraison',
  },
];

export default function App() {
  const [activeFilter, setActiveFilter] = useState<FilterId>('toutes');
  const [form, setForm] = useState<PreorderFormState>(INITIAL_FORM_STATE);

  const handleFormChange = (patch: Partial<PreorderFormState>) => {
    setForm((prev) => ({ ...prev, ...patch }));
  };

  const handleToggleOption = (option: string) => {
    setForm((prev) => {
      const exists = prev.options.includes(option);
      return {
        ...prev,
        options: exists
          ? prev.options.filter((item) => item !== option)
          : [...prev.options, option],
      };
    });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectBox = (box: GiftBox) => {
    setForm((prev) => ({ ...prev, boxId: box.id }));
    scrollToSection('personnaliser');
  };

  const handleSelectGamme = (gammeId: GammeId) => {
    setForm((prev) => ({ ...prev, gamme: gammeId }));
    scrollToSection('personnaliser');
  };

  return (
    <div id="accueil" className="min-h-screen bg-[#FCF8F7] text-[#2E2226]">
      {/* 1. En-tête fixe (sticky) */}
      <Header />

      <main>
        {/* 2. Hero */}
        <section className="overflow-x-clip py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <h1 className="font-serif text-[clamp(2.25rem,4.4vw,3.75rem)] font-semibold leading-[1.12] tracking-tight text-[#7A1F3D]">
                  Offrez plus qu’un cadeau, offrez une émotion.
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5A474D] sm:text-lg">
                  Nous composons votre box cadeau personnalisée avec les
                  souvenirs du destinataire, soigneusement emballée puis livrée
                  partout au Maroc.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={() => scrollToSection('catalogue')}
                    className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#7A1F3D] px-7 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#5E162E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1F3D]"
                  >
                    <span>Choisir ma box</span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection('personnaliser')}
                    className="inline-flex min-h-[48px] shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-[#D8BFC7] bg-[#F9EEF1] px-7 py-3 text-sm font-semibold text-[#7A1F3D] transition-colors duration-200 hover:bg-[#F3DDE3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1F3D]"
                  >
                    Personnaliser
                  </button>
                </div>

                {/* 3 mini-garanties */}
                <ul className="mt-8 grid grid-cols-1 gap-3 border-t border-[#EFE0E5] pt-6 sm:grid-cols-3 sm:gap-4">
                  {GUARANTEES.map(({ icon: Icon, label }) => (
                    <li
                      key={label}
                      className="flex items-start gap-2.5 text-xs font-medium leading-snug text-[#4A393E] sm:flex-col sm:gap-2"
                    >
                      <Icon
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#7A1F3D] sm:mt-0"
                        strokeWidth={1.9}
                        aria-hidden="true"
                      />
                      <span>{label}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-[24px] bg-[#F9EEF1] shadow-[0_18px_45px_rgba(122,31,61,0.12)]">
                  <SafeImage
                    src={HERO_IMAGE}
                    alt="Coffret cadeau élégant rose poudré noué d’un ruban doré"
                    fallbackLabel="DREAMS Gift"
                    loading="eager"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Gammes — 3 cartes côte à côte exactement comme la maquette */}
        <section id="gammes" className="scroll-mt-20 py-10 sm:py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
                {GAMMES.map((gamme) => {
                  const isClassic = gamme.variant === 'classic';
                  const isPremium = gamme.variant === 'premium';
                  const isLuxe = gamme.variant === 'luxe';
                  const isSelected = form.gamme === gamme.id;

                  return (
                    <button
                      key={gamme.id}
                      type="button"
                      onClick={() => handleSelectGamme(gamme.id)}
                      className={`group flex flex-col items-center rounded-[20px] px-6 py-8 text-center transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1F3D] sm:px-7 ${
                        isClassic
                          ? 'bg-[#F9EEF1] text-[#7A1F3D] shadow-[0_8px_24px_rgba(122,31,61,0.06)] ring-1 ring-[#F3DDE3]'
                          : ''
                      } ${
                        isPremium
                          ? 'bg-[#7A1F3D] text-white shadow-[0_12px_28px_rgba(122,31,61,0.2)]'
                          : ''
                      } ${
                        isLuxe
                          ? 'bg-[#3B0F20] text-[#E5C178] shadow-[0_12px_28px_rgba(59,15,32,0.24)] ring-1 ring-[#E5C178]/25'
                          : ''
                      } ${
                        isSelected
                          ? isLuxe
                            ? 'ring-2 ring-[#E5C178]'
                            : 'ring-2 ring-[#7A1F3D] ring-offset-2 ring-offset-[#FCF8F7]'
                          : ''
                      }`}
                    >
                      <h2 className="font-serif text-2xl font-semibold tracking-tight sm:text-[26px]">
                        {gamme.title}
                      </h2>
                      <p className="mt-1.5 text-base font-bold tabular-nums">
                        {gamme.priceRange}
                      </p>
                      <p
                        className={`mt-2.5 text-sm leading-relaxed ${
                          isClassic
                            ? 'text-[#5A474D]'
                            : isPremium
                            ? 'text-white/85'
                            : 'text-[#F3E6CA]/90'
                        }`}
                      >
                        {gamme.subtitle}
                      </p>
                      <ul
                        className={`mt-4 space-y-1.5 text-xs ${
                          isClassic
                            ? 'text-[#665359]'
                            : isPremium
                            ? 'text-white/80'
                            : 'text-[#E5C178]/85'
                        }`}
                      >
                        {gamme.details.map((detail) => (
                          <li key={detail}>{detail}</li>
                        ))}
                      </ul>
                    </button>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </section>

        {/* 4. Catalogue — 3 collections, 12 box */}
        <CatalogSection
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          selectedBoxId={form.boxId}
          onSelectBox={handleSelectBox}
        />

        {/* 5. Concept « Un souvenir en 3 actes » */}
        <section className="bg-[#F9EEF1]/70 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="mx-auto max-w-2xl text-center">
                <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#7A1F3D] sm:text-4xl">
                  Un souvenir en 3 actes
                </h2>
                <p className="mt-3 text-base text-[#665359]">
                  Un parcours simple, transparent et rassurant du premier
                  message jusqu’à la remise en main propre.
                </p>
              </div>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {STEPS.map((step, index) => (
                <Reveal key={step.number} delayMs={index * 70}>
                  <div className="flex h-full flex-col rounded-[20px] bg-white p-7 shadow-[0_8px_24px_rgba(122,31,61,0.05)] ring-1 ring-[#F0DFE4]">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F9EEF1] font-serif text-xl font-semibold tabular-nums text-[#7A1F3D]">
                      {step.number}
                    </span>
                    <h3 className="mt-5 font-serif text-2xl font-semibold text-[#2E2226]">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#665359]">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 6, 7 & 8. Personnalisation + Récapitulatif + WhatsApp */}
        <PreorderSection
          whatsappNumber={WHATSAPP_NUMBER}
          form={form}
          onFormChange={handleFormChange}
          onToggleOption={handleToggleOption}
        />

        {/* 9. Questions fréquentes */}
        <FaqSection />
      </main>

      {/* 10. Pied de page bordeaux */}
      <footer className="bg-[#7A1F3D] text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-md">
              <p className="font-serif text-2xl font-semibold tracking-tight">
                DREAMS <span className="font-normal italic">Gift</span>
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/85">
                DREAMS Gift — Offrez plus qu’un cadeau, offrez une émotion.
              </p>
            </div>

            <nav
              aria-label="Liens de pied de page"
              className="flex flex-wrap items-center gap-6 text-sm font-medium text-white/90"
            >
              <a
                href="#catalogue"
                className="transition-colors hover:text-white hover:underline underline-offset-4"
              >
                Nos box
              </a>
              <a
                href="#gammes"
                className="transition-colors hover:text-white hover:underline underline-offset-4"
              >
                Gammes
              </a>
              <a
                href="#personnaliser"
                className="transition-colors hover:text-white hover:underline underline-offset-4"
              >
                Précommander
              </a>
            </nav>
          </div>

          <div className="mt-8 border-t border-white/15 pt-6 text-xs text-white/75">
            Projet étudiant de l’EST Salé — page de précommande
          </div>
        </div>
      </footer>
    </div>
  );
}
