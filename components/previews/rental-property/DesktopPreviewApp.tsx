"use client";

import { ImageWithFallback } from "./ImageWithFallback";
import { useStableTranslation } from '@/i18n/useStableTranslation';

const IMG = {
  hero: "https://images.unsplash.com/photo-1707498439617-e211da855aa0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1600",
  living:
    "https://images.unsplash.com/photo-1761782791727-3994283faa88?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=900",
  kitchen:
    "https://images.unsplash.com/photo-1502005097973-6a7082348e28?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=900",
  bedroom:
    "https://images.unsplash.com/photo-1774437290582-1e859402001f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=900",
  bathroom:
    "https://images.unsplash.com/photo-1650894622076-e09ab837c502?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=900",
  exterior:
    "https://images.unsplash.com/photo-1430000589629-f04107b5597c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=900",
  lake: "https://images.unsplash.com/photo-1696914083279-3ce7756f41a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=900",
  description:
    "https://images.unsplash.com/photo-1704902949428-65e05241291a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=900",
  contact:
    "https://images.unsplash.com/photo-1740118511889-fdd87265ff55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=900",
};

type IconProps = {
  className?: string;
};

const sw = 1.25;
const ICON = "#6F6A60";

const I = {
  Wifi: (p: IconProps) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke={ICON}
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...p}
    >
      <path d="M2.5 9.5a16 16 0 0 1 19 0" />
      <path d="M5.5 13a11 11 0 0 1 13 0" />
      <path d="M8.5 16.5a6 6 0 0 1 7 0" />
      <circle
        cx="12"
        cy="19.5"
        r="0.7"
        fill={ICON}
        stroke="none"
      />
    </svg>
  ),
  Kitchen: (p: IconProps) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke={ICON}
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...p}
    >
      <rect x="4.5" y="3.5" width="15" height="17" rx="1.5" />
      <line x1="4.5" y1="10" x2="19.5" y2="10" />
      <line x1="8" y1="6.6" x2="9" y2="6.6" />
      <line x1="12" y1="6.6" x2="13" y2="6.6" />
      <line x1="12" y1="13.5" x2="12" y2="17.5" />
    </svg>
  ),
  Parking: (p: IconProps) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke={ICON}
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...p}
    >
      <rect x="4.5" y="4.5" width="15" height="15" rx="1.5" />
      <path d="M10 17V8h3.4a2.6 2.6 0 0 1 0 5.2H10" />
    </svg>
  ),
  Sauna: (p: IconProps) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke={ICON}
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...p}
    >
      <path d="M3.5 20V11l8.5-5.5L20.5 11v9" />
      <path d="M3.5 20h17" />
      <path d="M10 15c1-1.2-1-2 0-3.2s-1-2 0-3.2" />
      <path d="M14 15c1-1.2-1-2 0-3.2s-1-2 0-3.2" />
    </svg>
  ),
  Heating: (p: IconProps) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke={ICON}
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...p}
    >
      <path d="M14 3c-1 3.5 2 4-1 7-2.4 2.4-5 4-5 7a4 4 0 0 0 8 0c0-1.5-1-2.5-1-4 1.5 1 3 2 3 4a6 6 0 1 1-12 0c0-4 6-6 6-10 0-1.5-.5-2.5 2-4z" />
    </svg>
  ),
  Washer: (p: IconProps) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke={ICON}
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...p}
    >
      <rect x="4.5" y="3.5" width="15" height="17" rx="1.5" />
      <circle cx="12" cy="13.5" r="4" />
      <circle cx="12" cy="13.5" r="1.4" />
      <line x1="7.5" y1="6.7" x2="8.5" y2="6.7" />
      <line x1="10" y1="6.7" x2="11" y2="6.7" />
    </svg>
  ),
  Tv: (p: IconProps) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke={ICON}
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...p}
    >
      <rect x="3.5" y="5.5" width="17" height="11" rx="1.5" />
      <line x1="9" y1="20.5" x2="15" y2="20.5" />
      <line x1="12" y1="16.5" x2="12" y2="20.5" />
    </svg>
  ),
  Workspace: (p: IconProps) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke={ICON}
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...p}
    >
      <rect x="3.5" y="5.5" width="13" height="8.5" rx="1" />
      <line x1="6" y1="18.5" x2="14" y2="18.5" />
      <line x1="10" y1="14" x2="10" y2="18.5" />
      <line x1="19" y1="9" x2="21" y2="9" />
      <line x1="19" y1="13" x2="21" y2="13" />
    </svg>
  ),
  Arrow: (p: IconProps) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...p}
    >
      <line x1="4" y1="12" x2="20" y2="12" />
      <polyline points="14 6 20 12 14 18" />
    </svg>
  ),
};

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-[11px] tracking-[0.32em] uppercase text-[#9A958B]">
      {children}
    </div>
  );
}

function SectionHeader({
  number,
  label,
  title,
  trailing,
}: {
  number: string;
  label: string;
  title: string;
  trailing?: React.ReactNode;
}) {
  return (
    <div
      className="flex items-end justify-between mb-16"
    >
      <div className="space-y-5">
        <Eyebrow>
          {number} — {label}
        </Eyebrow>
        <h2 className="text-[36px] leading-[1.15] font-light tracking-[-0.012em]">{title}</h2>
      </div>
      {trailing}
    </div>
  );
}

export default function App() {
  const { t, language } = useStableTranslation();
  const mockupT = (key: string, options?: { returnObjects?: boolean }) =>
    t(`gallery.projects.rentalProperty.mockup.${key}`, options as any);
  const defaultPropertyParagraphs = [
    'Tucked away on a quiet stretch of shoreline, the cabin is built from local pine and warm oak - soft surfaces shaped by natural light.',
    'The open living area opens onto a generous deck, where mornings begin with coffee and end with the slow fade of evening over the water.',
  ];

  const translatedPropertyParagraphs = mockupT('property.paragraphs', { returnObjects: true }) as unknown;
  const propertyParagraphs =
    language === 'hr' && Array.isArray(translatedPropertyParagraphs)
      ? translatedPropertyParagraphs.filter((item): item is string => typeof item === 'string')
      : defaultPropertyParagraphs;

  const gallery = [
    { id: 'living', src: IMG.living, alt: "Living Room" },
    { id: 'kitchen', src: IMG.kitchen, alt: "Kitchen" },
    { id: 'bedroom', src: IMG.bedroom, alt: "Bedroom" },
    { id: 'bathroom', src: IMG.bathroom, alt: "Bathroom" },
    { id: 'exterior', src: IMG.exterior, alt: "Exterior" },
    { id: 'lake', src: IMG.lake, alt: "Lake View" },
  ];

  const amenities = [
    { id: 'wifi', name: "Wi-Fi", Icon: I.Wifi },
    { id: 'kitchen', name: "Kitchen", Icon: I.Kitchen },
    { id: 'parking', name: "Parking", Icon: I.Parking },
    { id: 'sauna', name: "Sauna", Icon: I.Sauna },
    { id: 'heating', name: "Heating", Icon: I.Heating },
    { id: 'washer', name: "Washer", Icon: I.Washer },
    { id: 'tv', name: "Smart TV", Icon: I.Tv },
    { id: 'workspace', name: "Workspace", Icon: I.Workspace },
  ];

  const pad = "px-24"; // consistent horizontal padding across sections

  return (
    <div className="w-full bg-white text-[#2A2926] font-light antialiased [font-family:'Inter','Manrope',-apple-system,BlinkMacSystemFont,'SF_Pro_Display',system-ui,sans-serif]">
      <div className="w-full overflow-hidden">
        {/* Nav */}
        <header
          className={`flex items-center justify-between ${pad} pt-9 pb-9 border-b border-[#E8E3DA]`}
        >
              <div className="text-[12px] tracking-[0.34em] uppercase">
                {language === 'hr' ? mockupT('nav.brand') : 'Stay · Haven'}
              </div>
          <nav className="flex gap-12 text-[#5C5852] text-[13px] tracking-[0.06em]">
                <span>{language === 'hr' ? mockupT('nav.home') : 'Home'}</span>
                <span>{language === 'hr' ? mockupT('nav.stays') : 'Stays'}</span>
                <span>{language === 'hr' ? mockupT('nav.journal') : 'Journal'}</span>
                <span>{language === 'hr' ? mockupT('nav.contact') : 'Contact'}</span>
          </nav>
          <button
            className="px-6 py-2.5 bg-white text-[#2A2926] border border-[#E8E3DA] rounded-full text-[11px] tracking-[0.22em] uppercase"
          >
                {language === 'hr' ? mockupT('nav.reserve') : 'Reserve'}
          </button>
        </header>

        {/* 1. Hero */}
        <section className="relative h-[680px] overflow-hidden">
          <ImageWithFallback
            src={IMG.hero}
            alt="Modern lakeside cabin"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,18,15,0.05)_0%,rgba(20,18,15,0.08)_45%,rgba(20,18,15,0.42)_100%)]"
          />
          <div
            className={`relative h-full flex items-center ${pad}`}
          >
            <div className="max-w-xl text-white">
              <div className="text-[11px] tracking-[0.32em] uppercase text-white/85 mb-8">
                {language === 'hr' ? mockupT('hero.eyebrow') : 'Nº 04 — Lakeside Series'}
              </div>
              <h1 className="text-[64px] leading-[1.04] font-extralight tracking-[-0.015em]">
                {language === 'hr' ? `${mockupT('hero.titleLine1')}\n${mockupT('hero.titleLine2')}` : (
                  <>Modern Lakeside<br/>Retreat</>
                )}
              </h1>
              <p className="text-[17px] leading-[1.6] font-light text-white/92 tracking-[-0.005em] max-w-[460px] mt-8">
                {language === 'hr' ? mockupT('hero.description') : 'A quiet three-bedroom cabin of wood and glass, set among pines at the water\'s edge.'}
              </p>
              <div className="flex items-center gap-10 mt-11">
                <button className="px-8 py-3.5 bg-white text-[#2A2926] border border-white rounded-full text-[12px] tracking-[0.22em] uppercase">
                  {language === 'hr' ? mockupT('hero.buttons.checkAvailability') : 'Check Availability'}
                </button>
                <button className="px-7 py-3.5 flex items-center gap-3 bg-transparent text-white border border-white/55 rounded-full text-[12px] tracking-[0.22em] uppercase">
                  {language === 'hr' ? mockupT('hero.buttons.explore') : 'Explore'} <I.Arrow className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Gallery */}
        <section className={`${pad} pt-32 pb-32`}>
          <SectionHeader
            number="01"
            label={language === 'hr' ? mockupT('gallery.label') : 'Gallery'}
            title={language === 'hr' ? mockupT('gallery.title') : 'A quiet portrait of the home'}
            trailing={
              <span className="flex items-center gap-3 text-[12px] tracking-[0.22em] uppercase text-[#5C5852]">
                {language === 'hr' ? mockupT('gallery.viewAll') : 'View All'} <I.Arrow className="w-4 h-4" />
              </span>
            }
          />
          <div className="grid grid-cols-3 gap-8">
            {gallery.map((photo) => (
              <figure key={photo.alt} className="space-y-5">
                <div className="aspect-[4/5] overflow-hidden bg-[#F6F3EE] rounded-[3px]">
                  <ImageWithFallback
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="flex items-center justify-between">
                  <span className="text-[11px] tracking-[0.26em] uppercase text-[#9A958B]">
                    {language === 'hr' ? mockupT(`gallery.items.${photo.id}`) : photo.alt}
                  </span>
                  <span className="w-6 h-px bg-[#C7A98A]" />
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <div className="border-t border-[#E8E3DA]" />

        {/* 3. Property Description */}
        <section className={`${pad} pt-32 pb-32`}>
          <div className="grid grid-cols-12 gap-16 items-start">
            <div className="col-span-7 space-y-10">
              <div className="space-y-5">
                <Eyebrow>{language === 'hr' ? mockupT('property.eyebrow') : '02 — The Property'}</Eyebrow>
                <h2 className="text-[36px] leading-[1.15] font-light tracking-[-0.012em]">{language === 'hr' ? mockupT('property.title') : 'Designed for slow mornings'}</h2>
              </div>
              <div className="space-y-6 text-[15px] leading-[1.7] font-light text-[#5C5852]">
                {propertyParagraphs.map((p, i) => (
                    <p key={i}>
                      {p}
                    </p>
                  ))}
              </div>
              <ul className="grid grid-cols-2 gap-x-12 gap-y-0 text-[13px] text-[#2A2926]">
                {[
                  { id: 'threeBeds', label: 'Three bedrooms · sleeps six' },
                  { id: 'twoBaths', label: 'Two full bathrooms' },
                  { id: 'privateDeck', label: 'Private deck, lake view' },
                  { id: 'fullKitchen', label: 'Fully equipped kitchen' },
                  { id: 'fireplace', label: 'Wood-burning fireplace' },
                  { id: 'trails', label: 'Walking distance to trails' },
                ].map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center gap-4 py-4 border-b border-[#E8E3DA]"
                  >
                    <span className="w-5 h-px bg-[#C7A98A]" />
                    {language === 'hr' ? mockupT(`property.bullets.${item.id}`) : item.label}
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-5">
              <div className="aspect-[4/5] overflow-hidden bg-[#F6F3EE] rounded-[3px]">
                <ImageWithFallback
                  src={IMG.description}
                  alt="Interior view"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 4. Amenities */}
        <section className={`${pad} pt-32 pb-32 bg-[#F6F3EE]`}>
          <SectionHeader
            number="03"
            label={language === 'hr' ? mockupT('amenities.heading') : 'Amenities'}
            title={language === 'hr' ? mockupT('amenities.title') : 'Thoughtful, never excessive'}
          />
          <div className="grid grid-cols-4 gap-x-10 gap-y-16">
            {amenities.map(({ id, name, Icon }) => (
              <div key={id} className="flex flex-col items-start gap-6">
                <Icon className="w-7 h-7" />
                <div className="w-full space-y-3">
                  <div className="text-[14px] text-[#2A2926]">{language === 'hr' ? mockupT(`amenities.${id}`) : name}</div>
                  <div className="w-6 h-px bg-[#C7A98A]" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Contact / Booking */}
        <section className={`${pad} pt-32 pb-36`}>
          <div className="grid grid-cols-12 gap-16 items-stretch">
            <div className="col-span-5">
              <div className="h-full min-h-[520px] overflow-hidden bg-[#F6F3EE] rounded-[3px]">
                <ImageWithFallback
                  src={IMG.contact}
                  alt="Lake view through cabin window"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="col-span-7 space-y-12">
              <div className="space-y-5">
                <Eyebrow>{language === 'hr' ? mockupT('contact.eyebrow') : '04 — Enquire'}</Eyebrow>
                <h2 className="text-[36px] leading-[1.15] font-light tracking-[-0.012em]">{language === 'hr' ? mockupT('contact.title') : 'Reserve your stay'}</h2>
                <p className="text-[17px] leading-[1.6] font-light text-[#5C5852] tracking-[-0.005em] max-w-[420px]">
                  {language === 'hr' ? mockupT('contact.subtext') : 'Leave a note and our hosts will respond within a day.'}
                </p>
              </div>
              <div className="space-y-10">
                {[
                  { id: 'name', label: "Name", value: language === 'hr' ? 'Ivana Horvat' : 'Jane Doe' },
                  { id: 'email', label: "Email", value: language === 'hr' ? 'ivana@example.com' : 'jane@example.com' },
                ].map((f) => (
                  <div key={f.id} className="space-y-4">
                    <div className="text-[11px] tracking-[0.26em] uppercase text-[#9A958B]">
                      {language === 'hr' ? mockupT(`contact.form.${f.id}`) : f.label}
                    </div>
                    <div className="border-b border-[#E8E3DA] pb-[14px] text-[15px] text-[#2A2926]">
                      {f.value}
                    </div>
                  </div>
                ))}
                <div className="space-y-4">
                  <div className="text-[11px] tracking-[0.26em] uppercase text-[#9A958B]">
                    {language === 'hr' ? mockupT('contact.form.message') : 'Message'}
                  </div>
                  <div className="border-b border-[#E8E3DA] pb-[14px] min-h-[100px] text-[15px] text-[#9A958B] leading-[1.75]">
                    {language === 'hr' ? mockupT('contact.form.placeholder') : 'Tell us about your stay…'}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-6 pt-2">
                <button className="px-9 py-3.5 flex items-center gap-3 bg-white text-[#2A2926] border border-[#2A2926] rounded-full text-[12px] tracking-[0.22em] uppercase">
                  Send Enquiry <I.Arrow className="w-4 h-4" />
                </button>
                <span className="text-[11px] tracking-[0.22em] uppercase text-[#9A958B]">
                  Or write to hello@stayhaven.co
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className={`${pad} flex justify-between items-center pt-9 pb-9 border-t border-[#E8E3DA] text-[#9A958B] text-[11px] tracking-[0.24em] uppercase`}>
          <span>© 2026 Stay · Haven</span>
          <span>Designed in Northern Light</span>
          <span>Privacy · Terms · Press</span>
        </footer>
      </div>
    </div>
  );
}