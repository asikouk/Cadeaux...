import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/catalog';
import { Reveal } from './Reveal';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section id="faq" className="bg-[#F9EEF1]/65 py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center">
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#7A1F3D] sm:text-4xl">
              Questions fréquentes
            </h2>
            <p className="mt-3 text-base text-[#665359]">
              Tout savoir avant d’envoyer votre précommande sur WhatsApp.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={60}>
          <div className="mt-10 divide-y divide-[#EAD5DC] overflow-hidden rounded-[20px] bg-white ring-1 ring-[#F0DFE4]">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `faq-panel-${index}`;
              const buttonId = `faq-button-${index}`;

              return (
                <div key={item.question}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(index)}
                      className="flex min-h-[60px] w-full items-center justify-between gap-4 px-6 py-4 text-left text-base font-medium text-[#2E2226] transition-colors hover:bg-[#FCF8F7] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#7A1F3D]"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#7A1F3D] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="px-6 pb-5 pr-12 text-sm leading-relaxed text-[#665359]"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
