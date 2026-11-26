import React from 'react';
import { SERVICES_DATA } from '../constants/data';
import { Activity, Accessibility, Hand, type LucideIcon } from 'lucide-react';
import { useTranslation } from '../i18n';

export interface ServicesSectionProps {
  isLoading?: boolean;
}

const treatmentAreas: { title: string; categories: string[]; icon: LucideIcon }[] = [
  {
    title: 'Terapia manuale e trattamento del dolore',
    categories: ['manuale', 'terapie-manuali'],
    icon: Hand,
  },
  {
    title: 'Riabilitazione e recupero funzionale',
    categories: ['ortopedica', 'neurologica'],
    icon: Activity,
  },
  {
    title: 'Postura e movimento',
    categories: ['posturale'],
    icon: Accessibility,
  },
];

const getRequiredService = (id: string) => {
  const service = SERVICES_DATA.find((item) => item.id === id);
  if (!service) {
    throw new Error(`ServicesSection requires "${id}" in SERVICES_DATA`);
  }
  return service;
};

const firstVisit = getRequiredService('prima-visita');
const followUp = getRequiredService('terapia-manuale');

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  isLoading = false
}) => {
  const { t } = useTranslation();

  if (isLoading) {
    return (
      <section 
        id="servizi" 
        aria-label="Caricamento trattamenti" 
        className="scroll-mt-24 py-12 sm:py-16 border-t border-black/[0.06]"
      >
        <div className="text-center mb-8 px-4">
          <div className="h-8 w-64 bg-gray-200/80 rounded-xl animate-pulse mx-auto mb-2" />
          <div className="h-4 w-96 max-w-full bg-gray-200/60 rounded-lg animate-pulse mx-auto" />
        </div>

        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {[1, 2].map((item) => (
              <div
                key={item}
                className="h-28 bg-white rounded-2xl border border-black/[0.06] animate-pulse"
              />
            ))}
          </div>
          <div className="space-y-5">
            {[1, 2, 3].map((item) => (
              <div key={item} className="border-t border-black/[0.08] pt-5">
                <div className="h-5 w-2/5 bg-gray-200/80 rounded mb-3" />
                <div className="h-3 w-full bg-gray-100 rounded mb-2" />
                <div className="h-3 w-4/5 bg-gray-100 rounded" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section 
      id="servizi" 
      aria-labelledby="services-heading"
      className="scroll-mt-24 py-12 sm:py-16 md:py-20 border-t border-black/[0.06]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 md:px-10 lg:px-8 xl:px-0">
        
        {/* Intestazione Sezione */}
        <div className="text-center mb-8 sm:mb-10 max-w-2xl mx-auto">
          <span className="text-[12px] font-medium uppercase text-[#006875] bg-[#006875]/10 px-3 py-1 rounded-full">
            {t.services.badge}
          </span>
          <h2 
            id="services-heading"
            className="text-[32px] sm:text-[38px] font-semibold text-[#1d1d1f] mt-3 mb-3 leading-[1.15]"
          >
            {t.services.title}
          </h2>
          <p className="text-[16px] text-[#6e6e73] leading-[1.6]">
            {t.services.subtitle}
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <section aria-labelledby="services-pricing-heading" className="mb-12">
            <h3 id="services-pricing-heading" className="text-[18px] font-semibold text-[#1d1d1f] mb-4">
              Tariffe
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 rounded-[24px] border border-black/[0.07] bg-white overflow-hidden">
              <div className="p-6 sm:p-7 border-b sm:border-b-0 sm:border-r border-black/[0.07]">
                <p className="text-[14px] font-medium text-[#6e6e73] mb-2">Prima visita</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-[30px] font-semibold tracking-tight text-[#006875]">{firstVisit.price}</span>
                  <span className="text-[14px] text-[#6e6e73]">{firstVisit.duration}</span>
                </div>
                <p className="text-[13px] text-[#6e6e73] mt-2">Colloquio e valutazione funzionale.</p>
              </div>
              <div className="p-6 sm:p-7">
                <p className="text-[14px] font-medium text-[#6e6e73] mb-2">Trattamenti successivi</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-[30px] font-semibold tracking-tight text-[#006875]">{followUp.price}</span>
                  <span className="text-[14px] text-[#6e6e73]">{followUp.duration} a seduta</span>
                </div>
                <p className="text-[13px] text-[#6e6e73] mt-2">La stessa tariffa per tutte le aree di trattamento.</p>
              </div>
            </div>
          </section>

          <div>
            <h3 className="text-[18px] font-semibold text-[#1d1d1f] mb-2">
              Aree di trattamento
            </h3>
            <p className="text-[14px] text-[#6e6e73] mb-3">
              Il percorso viene definito in base alla valutazione e agli obiettivi concordati.
            </p>
            <div className="border-y border-black/[0.08] divide-y divide-black/[0.08]">
              {treatmentAreas.map((area) => {
                const Icon = area.icon;
                const services = SERVICES_DATA.filter((service) => area.categories.includes(service.category));

                return (
                  <article key={area.title} className="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-3 sm:gap-8 py-6">
                    <h4 className="flex items-start gap-3 text-[15px] font-semibold text-[#1d1d1f]">
                      <Icon className="w-5 h-5 mt-0.5 text-[#006875] shrink-0" aria-hidden="true" />
                      {area.title}
                    </h4>
                    <ul className="space-y-4">
                      {services.map((service) => (
                        <li key={service.id}>
                          <p className="text-[14px] font-medium text-[#1d1d1f]">{service.title}</p>
                          <p className="text-[13px] text-[#6e6e73] leading-relaxed mt-1">
                            {service.shortDesc || service.shortDescription}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;
