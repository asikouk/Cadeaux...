import { Check } from 'lucide-react';
import {
  COLLECTIONS,
  GIFT_BOXES,
  type FilterId,
  type GiftBox,
} from '../data/catalog';
import { SafeImage } from './SafeImage';
import { Reveal } from './Reveal';

interface CatalogSectionProps {
  activeFilter: FilterId;
  onFilterChange: (filter: FilterId) => void;
  selectedBoxId: string;
  onSelectBox: (box: GiftBox) => void;
}

const FILTER_OPTIONS: { id: FilterId; label: string }[] = [
  { id: 'toutes', label: 'Toutes' },
  { id: 'femmes', label: 'Femmes' },
  { id: 'hommes', label: 'Hommes' },
  { id: 'enfants', label: 'Enfants' },
];

interface BoxRowCardProps {
  box: GiftBox;
  isSelected: boolean;
  onSelect: (box: GiftBox) => void;
  layout: 'compact' | 'grid';
}

function BoxCard({ box, isSelected, onSelect, layout }: BoxRowCardProps) {
  if (layout === 'compact') {
    return (
      <article
        className={`group flex flex-col gap-3 rounded-[18px] bg-white p-3 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(122,31,61,0.09)] ${
          isSelected
            ? 'ring-2 ring-[#7A1F3D] shadow-[0_10px_28px_rgba(122,31,61,0.12)]'
            : 'ring-1 ring-[#F0DFE4]/80'
        }`}
      >
        <div className="flex items-start gap-3">
          <div className="h-[78px] w-[88px] shrink-0 overflow-hidden rounded-[12px] bg-[#F9EEF1] sm:h-[88px] sm:w-[104px]">
            <SafeImage
              src={box.image}
              alt={box.alt}
              fallbackLabel={box.name}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div className="flex min-w-0 flex-1 flex-col">
            <h4 className="font-sans text-[15px] font-semibold leading-snug text-[#2E2226]">
              {box.name}
            </h4>
            <p className="mt-0.5 text-sm font-semibold tabular-nums text-[#7A1F3D]">
              Dès {box.price} DH
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#665359]">
              {box.description}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onSelect(box)}
          aria-pressed={isSelected}
          className={`inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1F3D] ${
            isSelected
              ? 'bg-[#7A1F3D] text-white'
              : 'bg-[#F9EEF1] text-[#7A1F3D] hover:bg-[#7A1F3D] hover:text-white'
          }`}
        >
          {isSelected ? (
            <>
              <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2.5} />
              <span>Box sélectionnée</span>
            </>
          ) : (
            <span>Choisir cette box</span>
          )}
        </button>
      </article>
    );
  }

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-[20px] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(122,31,61,0.1)] ${
        isSelected
          ? 'ring-2 ring-[#7A1F3D] shadow-[0_14px_34px_rgba(122,31,61,0.14)]'
          : 'ring-1 ring-[#F0DFE4]'
      }`}
    >
      <div className="aspect-[4/3] w-full overflow-hidden bg-[#F9EEF1]">
        <SafeImage
          src={box.image}
          alt={box.alt}
          fallbackLabel={box.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-medium text-[#665359]">
          Collection {box.collectionLabel}
        </p>
        <h3 className="mt-1 font-sans text-lg font-semibold leading-snug text-[#2E2226]">
          {box.name}
        </h3>
        <p className="mt-1 text-sm font-semibold tabular-nums text-[#7A1F3D]">
          Dès {box.price} DH
        </p>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#665359]">
          {box.description}
        </p>

        <button
          type="button"
          onClick={() => onSelect(box)}
          aria-pressed={isSelected}
          className={`mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1F3D] ${
            isSelected
              ? 'bg-[#7A1F3D] text-white'
              : 'bg-[#F9EEF1] text-[#7A1F3D] hover:bg-[#7A1F3D] hover:text-white'
          }`}
        >
          {isSelected ? (
            <>
              <Check className="h-4 w-4 shrink-0" strokeWidth={2.5} />
              <span>Box sélectionnée</span>
            </>
          ) : (
            <span>Choisir cette box</span>
          )}
        </button>
      </div>
    </article>
  );
}

export function CatalogSection({
  activeFilter,
  onFilterChange,
  selectedBoxId,
  onSelectBox,
}: CatalogSectionProps) {
  const filteredBoxes =
    activeFilter === 'toutes'
      ? GIFT_BOXES
      : GIFT_BOXES.filter((box) => box.collection === activeFilter);

  return (
    <section id="catalogue" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#7A1F3D] sm:text-4xl">
                Notre catalogue : 3 collections, 12 box
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#665359]">
                Choisissez la box qui lui ressemble. Un clic suffit pour
                l’ajouter à votre précommande personnalisée.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filtrer par collection"
              className="inline-flex w-full overflow-x-auto rounded-full bg-[#F9EEF1] p-1.5 sm:w-auto"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = activeFilter === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onFilterChange(option.id)}
                    className={`min-h-[40px] flex-1 shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1F3D] sm:flex-none sm:px-5 ${
                      isActive
                        ? 'bg-[#7A1F3D] text-white shadow-sm'
                        : 'text-[#5E162E] hover:bg-[#F3DDE3]'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {activeFilter === 'toutes' ? (
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {COLLECTIONS.map((col, idx) => {
              const items = GIFT_BOXES.filter((b) => b.collection === col.id);
              return (
                <Reveal key={col.id} delayMs={idx * 70}>
                  <div className="flex h-full flex-col rounded-[22px] bg-[#F9EEF1] p-5 sm:p-6">
                    <div className="mb-5 flex items-baseline justify-between border-b border-[#EBD6DD] pb-3">
                      <h3 className="font-serif text-2xl font-semibold text-[#7A1F3D]">
                        {col.label}
                      </h3>
                      <span className="text-xs font-medium text-[#665359]">
                        {items.length} box
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col gap-4">
                      {items.map((box) => (
                        <BoxCard
                          key={box.id}
                          box={box}
                          isSelected={selectedBoxId === box.id}
                          onSelect={onSelectBox}
                          layout="compact"
                        />
                      ))}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredBoxes.map((box, idx) => (
              <Reveal key={box.id} delayMs={idx * 50}>
                <BoxCard
                  box={box}
                  isSelected={selectedBoxId === box.id}
                  onSelect={onSelectBox}
                  layout="grid"
                />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
