"use client";

import { ImageWithFallback } from "./ImageWithFallback";
import { useStableTranslation } from '@/i18n/useStableTranslation';

const IMG = {
  hero: "https://images.unsplash.com/photo-1707498439617-e211da855aa0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
  living: "https://images.unsplash.com/photo-1761782791727-3994283faa88?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  kitchen: "https://images.unsplash.com/photo-1502005097973-6a7082348e28?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  bedroom: "https://images.unsplash.com/photo-1774437290582-1e859402001f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  bathroom: "https://images.unsplash.com/photo-1650894622076-e09ab837c502?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  exterior: "https://images.unsplash.com/photo-1430000589629-f04107b5597c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  lake: "https://images.unsplash.com/photo-1696914083279-3ce7756f41a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  description: "https://images.unsplash.com/photo-1704902949428-65e05241291a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  contact: "https://images.unsplash.com/photo-1740118511889-fdd87265ff55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
};

const c = {
  page: "#F3F1EC",
  surface: "#FFFFFF",
  panel: "#F6F3EE",
  line: "#E8E3DA",
  ink: "#2A2926",
  body: "#5C5852",
  muted: "#9A958B",
  wood: "#C7A98A",
};

const sans = {
  fontFamily:
    "'Inter', 'Manrope', -apple-system, BlinkMacSystemFont, 'SF Pro Display', system-ui, sans-serif",
  fontWeight: 300,
  WebkitFontSmoothing: "antialiased" as const,
};

const eyebrow = {
  fontSize: 10,
  letterSpacing: "0.3em",
  textTransform: "uppercase" as const,
  color: c.muted,
};

const h1 = { fontSize: 38, lineHeight: 1.08, fontWeight: 200, letterSpacing: "-0.015em" };
const h2 = { fontSize: 26, lineHeight: 1.18, fontWeight: 300, letterSpacing: "-0.012em" };
const body = { fontSize: 14, lineHeight: 1.75, fontWeight: 300, color: c.body };

const sw = 1.25;
const ICON = "#6F6A60";
type IconProps = { className?: string };

const I = {
  Wifi: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="none" stroke={ICON} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M2.5 9.5a16 16 0 0 1 19 0" />
      <path d="M5.5 13a11 11 0 0 1 13 0" />
      <path d="M8.5 16.5a6 6 0 0 1 7 0" />
      <circle cx="12" cy="19.5" r="0.7" fill={ICON} stroke="none" />
    </svg>
  ),
  Kitchen: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="none" stroke={ICON} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" {...p}>
      <rect x="4.5" y="3.5" width="15" height="17" rx="1.5" />
      <line x1="4.5" y1="10" x2="19.5" y2="10" />
      <line x1="12" y1="13.5" x2="12" y2="17.5" />
    </svg>
  ),
  Parking: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="none" stroke={ICON} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" {...p}>
      <rect x="4.5" y="4.5" width="15" height="15" rx="1.5" />
      <path d="M10 17V8h3.4a2.6 2.6 0 0 1 0 5.2H10" />
    </svg>
  ),
  Sauna: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="none" stroke={ICON} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M3.5 20V11l8.5-5.5L20.5 11v9" />
      <path d="M3.5 20h17" />
      <path d="M10 15c1-1.2-1-2 0-3.2s-1-2 0-3.2" />
      <path d="M14 15c1-1.2-1-2 0-3.2s-1-2 0-3.2" />
    </svg>
  ),
  Heating: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="none" stroke={ICON} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M14 3c-1 3.5 2 4-1 7-2.4 2.4-5 4-5 7a4 4 0 0 0 8 0c0-1.5-1-2.5-1-4 1.5 1 3 2 3 4a6 6 0 1 1-12 0c0-4 6-6 6-10 0-1.5-.5-2.5 2-4z" />
    </svg>
  ),
  Washer: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="none" stroke={ICON} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" {...p}>
      <rect x="4.5" y="3.5" width="15" height="17" rx="1.5" />
      <circle cx="12" cy="13.5" r="4" />
      <circle cx="12" cy="13.5" r="1.4" />
    </svg>
  ),
  Tv: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="none" stroke={ICON} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" {...p}>
      <rect x="3.5" y="5.5" width="17" height="11" rx="1.5" />
      <line x1="9" y1="20.5" x2="15" y2="20.5" />
      <line x1="12" y1="16.5" x2="12" y2="20.5" />
    </svg>
  ),
  Workspace: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="none" stroke={ICON} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" {...p}>
      <rect x="3.5" y="5.5" width="13" height="8.5" rx="1" />
      <line x1="6" y1="18.5" x2="14" y2="18.5" />
      <line x1="10" y1="14" x2="10" y2="18.5" />
    </svg>
  ),
  Menu: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="none" stroke={c.ink} strokeWidth={sw} strokeLinecap="round" {...p}>
      <line x1="4" y1="8" x2="20" y2="8" />
      <line x1="4" y1="16" x2="20" y2="16" />
    </svg>
  ),
  Arrow: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" {...p}>
      <line x1="4" y1="12" x2="20" y2="12" />
      <polyline points="14 6 20 12 14 18" />
    </svg>
  ),
};

export function MobileApp() {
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

  const PAD = 24;

  return (
    <div
      style={{
        width: "100%",
        background: c.surface,
        color: c.ink,
        ...sans,
      }}
    >
      {/* Nav */}
      <header
        className="flex items-center justify-between"
        style={{
          padding: `20px ${PAD}px`,
          borderBottom: `1px solid ${c.line}`,
        }}
      >
        <div style={{ fontSize: 11, letterSpacing: "0.32em", textTransform: "uppercase" }}>
          {language === 'hr' ? mockupT('nav.brand') : 'Stay · Haven'}
        </div>
        <I.Menu className="w-5 h-5" />
      </header>

      {/* 1. Hero */}
      <section>
        <div style={{ width: "100%", background: c.panel }}>
          <ImageWithFallback
            src={IMG.hero}
            alt="Modern lakeside cabin"
            style={{ width: "100%", height: "auto", display: "block" }}
          />
        </div>
        <div style={{ padding: `32px ${PAD}px 8px` }}>
          <div style={{ ...eyebrow, marginBottom: 16 }}>{language === 'hr' ? mockupT('hero.eyebrow') : 'Nº 04 — Lakeside'}</div>
          <h1 style={h1}>
            {language === 'hr' ? (`${mockupT('hero.titleLine1')}`) : 'Modern'}
            <br />
            {language === 'hr' ? mockupT('hero.titleLine2') : 'Lakeside Retreat'}
          </h1>
          <p
            style={{
              fontSize: 14,
              lineHeight: 1.7,
              color: c.body,
              marginTop: 20,
            }}
          >
            {language === 'hr' ? mockupT('hero.description') : "A quiet three-bedroom cabin of wood and glass, set among pines at the water's edge."}
          </p>
          <button
            className="w-full"
            style={{
              padding: "14px 0",
              background: c.ink,
              color: c.surface,
              border: `1px solid ${c.ink}`,
              borderRadius: 999,
              fontSize: 11,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              marginTop: 24,
            }}
          >
            {language === 'hr' ? mockupT('hero.buttons.checkAvailability') : 'Check Availability'}
          </button>
        </div>
      </section>

      {/* 2. Gallery */}
      <section style={{ padding: `56px ${PAD}px` }}>
        <div style={{ marginBottom: 28 }} className="space-y-3">
          <div style={eyebrow}>{language === 'hr' ? mockupT('gallery.label') : '01 — Gallery'}</div>
          <h2 style={h2}>{language === 'hr' ? mockupT('gallery.title') : 'A quiet portrait of the home'}</h2>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {gallery.map((photo) => (
            <figure key={photo.alt} className="space-y-2">
              <div
                className="aspect-[4/5] overflow-hidden"
                style={{ background: c.panel, borderRadius: 3 }}
              >
                <ImageWithFallback
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover"
                />
              </div>
                <figcaption
                style={{
                  fontSize: 10,
                  letterSpacing: "0.26em",
                  textTransform: "uppercase",
                  color: c.muted,
                }}
              >
                {language === 'hr' ? mockupT(`gallery.items.${photo.id}`) : photo.alt}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <div style={{ borderTop: `1px solid ${c.line}` }} />

      {/* 3. Property Description */}
      <section style={{ padding: `56px ${PAD}px` }}>
          <div style={{ marginBottom: 24 }} className="space-y-3">
          <div style={eyebrow}>{language === 'hr' ? mockupT('property.eyebrow') : '02 — The Property'}</div>
          <h2 style={h2}>{language === 'hr' ? mockupT('property.title') : 'Designed for slow mornings'}</h2>
        </div>
        <div className="space-y-4" style={body}>
          {propertyParagraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
        </div>
        <div
          className="overflow-hidden mt-7"
          style={{ background: c.panel, borderRadius: 3, aspectRatio: "4 / 5" }}
        >
          <ImageWithFallback
            src={IMG.description}
            alt="Interior view"
            className="w-full h-full object-cover"
          />
        </div>
        <ul style={{ fontSize: 13, color: c.ink, marginTop: 28 }}>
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
              className="flex items-center gap-3"
              style={{
                paddingTop: 14,
                paddingBottom: 14,
                borderBottom: `1px solid ${c.line}`,
              }}
            >
              <span style={{ width: 18, height: 1, background: c.wood }} />
              {language === 'hr' ? mockupT(`property.bullets.${item.id}`) : item.label}
            </li>
          ))}
        </ul>
      </section>

      {/* 4. Amenities */}
      <section style={{ padding: `56px ${PAD}px`, background: c.panel }}>
        <div style={{ marginBottom: 32 }} className="space-y-3">
          <div style={eyebrow}>{language === 'hr' ? mockupT('amenities.heading') : '03 — Amenities'}</div>
          <h2 style={h2}>{language === 'hr' ? mockupT('amenities.title') : 'Thoughtful, never excessive'}</h2>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10">
          {amenities.map(({ id, name, Icon }) => (
            <div key={id} className="flex flex-col items-start gap-4">
              <Icon className="w-6 h-6" />
              <div className="w-full space-y-2">
                <div style={{ fontSize: 13, color: c.ink }}>{language === 'hr' ? mockupT(`amenities.${id}`) : name}</div>
                <div style={{ width: 20, height: 1, background: c.wood }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Contact / Booking */}
      <section style={{ padding: `56px ${PAD}px` }}>
        <div
          className="overflow-hidden mb-7"
          style={{ background: c.panel, borderRadius: 3, aspectRatio: "4 / 3" }}
        >
          <ImageWithFallback
            src={IMG.contact}
            alt="Lake view through cabin window"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="space-y-3" style={{ marginBottom: 28 }}>
          <div style={eyebrow}>{language === 'hr' ? mockupT('contact.eyebrow') : '04 — Enquire'}</div>
          <h2 style={h2}>{language === 'hr' ? mockupT('contact.title') : 'Reserve your stay'}</h2>
          <p style={{ ...body, marginTop: 12 }}>
            {language === 'hr' ? mockupT('contact.subtext') : 'Leave a note and our hosts will respond within a day.'}
          </p>
        </div>
        <div className="space-y-7">
            {[
            { id: 'name', label: "Name", value: language === 'hr' ? 'Ivana Horvat' : 'Jane Doe' },
            { id: 'email', label: "Email", value: language === 'hr' ? 'ivana@example.com' : 'jane@example.com' },
          ].map((f) => (
            <div key={f.label} className="space-y-3">
              <div
                style={{
                  fontSize: 10,
                  letterSpacing: "0.26em",
                  textTransform: "uppercase",
                  color: c.muted,
                }}
              >
                {language === 'hr' ? mockupT(`contact.form.${f.id}`) : f.label}
              </div>
              <div
                style={{
                  borderBottom: `1px solid ${c.line}`,
                  paddingBottom: 12,
                  fontSize: 14,
                  color: c.ink,
                }}
              >
                {f.value}
              </div>
            </div>
          ))}
          <div className="space-y-3">
            <div
              style={{
                fontSize: 10,
                letterSpacing: "0.26em",
                textTransform: "uppercase",
                color: c.muted,
              }}
            >
              {language === 'hr' ? mockupT('contact.form.message') : 'Message'}
            </div>
            <div
              style={{
                borderBottom: `1px solid ${c.line}`,
                paddingBottom: 12,
                minHeight: 84,
                fontSize: 14,
                color: c.muted,
                lineHeight: 1.7,
              }}
            >
              {language === 'hr' ? mockupT('contact.form.placeholder') : 'Tell us about your stay…'}
            </div>
          </div>
        </div>
        <button
          className="mt-8 w-full flex items-center justify-center gap-3"
          style={{
            padding: "14px 0",
            background: c.surface,
            color: c.ink,
            border: `1px solid ${c.ink}`,
            borderRadius: 999,
            fontSize: 11,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            marginTop: 32,
          }}
        >
          {language === 'hr' ? mockupT('contact.sendEnquiry') : 'Send Enquiry'} <I.Arrow className="w-4 h-4" />
        </button>
      </section>

      {/* Footer */}
      <footer
        className="flex flex-col items-center gap-2 text-center"
        style={{
          padding: `28px ${PAD}px`,
          borderTop: `1px solid ${c.line}`,
          color: c.muted,
          fontSize: 10,
          letterSpacing: "0.24em",
          textTransform: "uppercase",
        }}
      >
        <span>{language === 'hr' ? mockupT('footer.copyright') : '© 2026 Stay · Haven'}</span>
        <span>{language === 'hr' ? mockupT('footer.links') : 'Privacy · Terms · Press'}</span>
      </footer>
    </div>
  );
}
