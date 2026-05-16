import React from 'react';
import type { Meta } from '@storybook/react';

const meta: Meta = {
  title: 'Foundation/Colors',
  parameters: {
    layout: 'fullscreen',
    controls: { disable: true },
    docs: { controls: { disable: true } },
    previewTabs: {
      canvas: { hidden: true },
    },
    viewMode: 'docs',
  },
};

export default meta;

const page: React.CSSProperties = {
  fontFamily: "'Source Sans Pro', sans-serif",
  width: '100%',
  maxWidth: '960px',
  margin: 0,
  padding: '48px 32px 80px',
  textAlign: 'left',
  boxSizing: 'border-box',
};

const h1: React.CSSProperties = {
  fontSize: '32px',
  fontWeight: 700,
  color: '#000000',
  margin: '0 0 12px',
  lineHeight: 1.2,
  letterSpacing: '-0.02em',
};

const h2: React.CSSProperties = {
  fontSize: '18px',
  fontWeight: 600,
  color: '#000000',
  margin: '0 0 8px',
  lineHeight: 1.35,
  letterSpacing: '-0.01em',
};

const lead: React.CSSProperties = {
  fontSize: '17px',
  lineHeight: 1.6,
  color: '#535353',
  margin: '0 0 40px',
  maxWidth: '56ch',
};

const sectionLead: React.CSSProperties = {
  fontSize: '15px',
  lineHeight: 1.55,
  color: '#535353',
  margin: '0 0 20px',
  maxWidth: '56ch',
};

const ColorSwatch = ({
  name,
  hex,
  description,
}: {
  name: string;
  hex: string;
  description?: string;
}) => {
  const needsBorder = hex.toLowerCase().includes('255, 255, 255') || hex === '#FFFFFF' || hex === '#ffffff';

  return (
    <div style={{ width: '120px', flexShrink: 0 }}>
      <div
        style={{
          width: '100%',
          height: '64px',
          backgroundColor: hex,
          border: needsBorder ? '1px solid #ACBDFE' : '1px solid rgba(0, 0, 0, 0.06)',
          borderRadius: '8px',
        }}
      />
      <div style={{ marginTop: '12px' }}>
        <p style={{ margin: 0, fontSize: '14px', fontWeight: 600, color: '#000000', lineHeight: 1.35 }}>
          {name}
        </p>
        <p
          style={{
            margin: '6px 0 0',
            fontSize: '12px',
            color: '#6b6b6b',
            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
            lineHeight: 1.45,
            wordBreak: 'break-all',
          }}
        >
          {hex}
        </p>
        {description ? (
          <span
            style={{
              display: 'inline-block',
              marginTop: '8px',
              padding: '3px 8px',
              fontSize: '11px',
              fontWeight: 600,
              color: '#1c40ca',
              backgroundColor: '#EDF0FD',
              border: '1px solid #ACBDFE',
              borderRadius: '4px',
            }}
          >
            {description}
          </span>
        ) : null}
      </div>
    </div>
  );
};

const GradientSwatch = ({
  name,
  from,
  to,
}: {
  name: string;
  from: string;
  to: string;
}) => (
  <div style={{ width: '220px', flexShrink: 0 }}>
    <div
      style={{
        width: '100%',
        height: '64px',
        background: `linear-gradient(135deg, ${from} 0%, ${to} 100%)`,
        border: '1px solid rgba(0, 0, 0, 0.06)',
        borderRadius: '8px',
      }}
    />
    <div style={{ marginTop: '12px' }}>
      <p style={{ margin: 0, fontSize: '14px', fontWeight: 600, color: '#000000', lineHeight: 1.35 }}>
        {name}
      </p>
      <p
        style={{
          margin: '6px 0 0',
          fontSize: '12px',
          color: '#6b6b6b',
          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
          lineHeight: 1.45,
        }}
      >
        {from} → {to}
      </p>
    </div>
  </div>
);

const ColorRow = ({ children }: { children: React.ReactNode }) => (
  <div
    style={{
      display: 'flex',
      flexWrap: 'wrap',
      gap: '28px 24px',
      justifyContent: 'flex-start',
      alignItems: 'flex-start',
    }}
  >
    {children}
  </div>
);

const Section = ({
  title,
  description,
  children,
  divided = false,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
  divided?: boolean;
}) => (
  <section
    style={{
      marginBottom: '56px',
      paddingTop: divided ? '48px' : 0,
      borderTop: divided ? '1px solid #e8e8e8' : 'none',
    }}
  >
    <h2 style={h2}>{title}</h2>
    {description ? <p style={sectionLead}>{description}</p> : null}
    <ColorRow>{children}</ColorRow>
  </section>
);

export const BaseColors = {
  render: () => (
    <div style={page}>
      <h1 style={h1}>Base Colors</h1>
      <p style={lead}>Core black and white values used across the system.</p>
      <div style={{ width: '100%', display: 'flex', justifyContent: 'flex-start' }}>
        <ColorRow>
          <ColorSwatch name="White" hex="#FFFFFF" />
          <ColorSwatch name="Black" hex="#000000" />
        </ColorRow>
      </div>
    </div>
  ),
};

export const BrandColors = {
  render: () => (
    <div style={page}>
      <h1 style={h1}>Brand Colors</h1>
      <p style={lead}>
        Core brand identity colors for marketing, hero surfaces, and branded UI moments.
      </p>

      <Section title="Brand primary">
        <ColorSwatch name="Brand Primary" hex="#0080A3" />
      </Section>

      <Section
        title="Brand gradient"
        description="Linear gradient from brand cyan to deep teal. Use for hero backgrounds, accents, and branded highlights."
        divided
      >
        <GradientSwatch name="Brand Gradient" from="#00AAD8" to="#0F3C46" />
        <ColorSwatch name="Gradient start" hex="#00AAD8" />
        <ColorSwatch name="Gradient end" hex="#0F3C46" />
      </Section>
    </div>
  ),
};

export const NeutralColors = {
  render: () => (
    <div style={page}>
      <h1 style={h1}>Neutral Colors</h1>
      <p style={lead}>
        A versatile grayscale palette for backgrounds, borders, and subtle UI elements.
      </p>
      <ColorRow>
        <ColorSwatch name="Neutral-10" hex="rgb(251, 251, 251)" />
        <ColorSwatch name="Neutral-20" hex="rgb(246, 247, 247)" />
        <ColorSwatch name="Neutral-30" hex="rgb(236, 238, 238)" />
        <ColorSwatch name="Neutral-40" hex="rgb(227, 228, 229)" />
        <ColorSwatch name="Neutral-50" hex="rgb(215, 217, 219)" />
        <ColorSwatch name="Neutral-60" hex="rgb(194, 198, 202)" />
        <ColorSwatch name="Neutral-70" hex="rgb(187, 191, 195)" />
        <ColorSwatch name="Neutral-80" hex="rgb(174, 179, 183)" />
        <ColorSwatch name="Neutral-90" hex="rgb(154, 161, 166)" />
        <ColorSwatch name="Neutral-100" hex="rgb(134, 142, 148)" description="AA" />
        <ColorSwatch name="Neutral-110" hex="rgb(93, 104, 113)" description="AAA" />
        <ColorSwatch name="Neutral-120" hex="rgb(53, 66, 77)" description="AAA" />
        <ColorSwatch name="Neutral-130" hex="rgb(42, 53, 62)" description="AAA" />
        <ColorSwatch name="Neutral-140" hex="rgb(32, 40, 46)" description="AAA" />
      </ColorRow>
    </div>
  ),
};

export const PrimaryColors = {
  render: () => (
    <div style={page}>
      <h1 style={h1}>Primary Colors</h1>
      <p style={lead}>Brand colors for primary actions, links, and key interface elements.</p>
      <ColorRow>
        <ColorSwatch name="Primary-10" hex="rgb(237, 240, 253)" />
        <ColorSwatch name="Primary-20" hex="rgb(225, 230, 255)" />
        <ColorSwatch name="Primary-30" hex="rgb(210, 219, 253)" />
        <ColorSwatch name="Primary-40" hex="rgb(172, 189, 254)" />
        <ColorSwatch name="Primary-50" hex="rgb(130, 156, 253)" />
        <ColorSwatch name="Primary-60" hex="rgb(93, 125, 246)" />
        <ColorSwatch name="Primary-70" hex="rgb(44, 82, 222)" />
        <ColorSwatch name="Primary-80" hex="rgb(28, 64, 202)" />
        <ColorSwatch name="Primary-90" hex="rgb(13, 47, 177)" />
        <ColorSwatch name="Primary-100" hex="rgb(4, 35, 154)" />
        <ColorSwatch name="Primary-110" hex="rgb(2, 25, 114)" />
        <ColorSwatch name="Primary-120" hex="rgb(2, 18, 81)" />
      </ColorRow>
    </div>
  ),
};

export const SemanticColors = {
  render: () => (
    <div style={page}>
      <h1 style={h1}>Semantic Colors</h1>
      <p style={lead}>Purpose-driven palettes for status, feedback, and messaging.</p>

      <Section title="Orange (Warnings & Highlights)">
        <ColorSwatch name="Orange-20" hex="rgb(255, 245, 235)" />
        <ColorSwatch name="Orange-40" hex="rgb(253, 195, 150)" />
        <ColorSwatch name="Orange-60" hex="rgb(230, 102, 5)" description="AA" />
        <ColorSwatch name="Orange-80" hex="rgb(185, 79, 4)" description="AAA" />
        <ColorSwatch name="Orange-100" hex="rgb(100, 44, 2)" />
      </Section>

      <Section title="Red (Errors & Danger)" divided>
        <ColorSwatch name="Red-20" hex="rgb(255, 236, 235)" />
        <ColorSwatch name="Red-40" hex="rgb(255, 187, 184)" />
        <ColorSwatch name="Red-60" hex="rgb(209, 11, 0)" description="AAA" />
        <ColorSwatch name="Red-80" hex="rgb(153, 8, 0)" description="AAA" />
        <ColorSwatch name="Red-100" hex="rgb(92, 0, 17)" description="AAA" />
      </Section>

      <Section title="Yellow (Caution)" divided>
        <ColorSwatch name="Yellow-20" hex="rgb(255, 247, 224)" />
        <ColorSwatch name="Yellow-40" hex="rgb(255, 223, 138)" />
        <ColorSwatch name="Yellow-60" hex="rgb(223, 163, 1)" />
        <ColorSwatch name="Yellow-80" hex="rgb(158, 114, 0)" description="AAA" />
        <ColorSwatch name="Yellow-100" hex="rgb(76, 55, 0)" />
      </Section>

      <Section title="Green (Success)" divided>
        <ColorSwatch name="Green-20" hex="rgb(218, 251, 232)" />
        <ColorSwatch name="Green-40" hex="rgb(139, 223, 178)" />
        <ColorSwatch name="Green-60" hex="rgb(0, 122, 57)" description="AAA" />
        <ColorSwatch name="Green-80" hex="rgb(0, 87, 40)" />
        <ColorSwatch name="Green-100" hex="rgb(0, 61, 28)" />
      </Section>

      <Section title="Blue (Information)" divided>
        <ColorSwatch name="Blue-20" hex="rgb(230, 244, 255)" />
        <ColorSwatch name="Blue-40" hex="rgb(145, 202, 255)" />
        <ColorSwatch name="Blue-60" hex="rgb(5, 102, 237)" />
        <ColorSwatch name="Blue-80" hex="rgb(6, 77, 193)" />
        <ColorSwatch name="Blue-100" hex="rgb(0, 29, 102)" />
      </Section>
    </div>
  ),
};

export const UsageGuidelines = {
  render: () => (
    <div style={{ ...page, maxWidth: '720px' }}>
      <h1 style={h1}>Usage Guidelines</h1>

      <section style={{ marginBottom: '48px' }}>
        <h2 style={h2}>Accessibility</h2>
        <ul
          style={{
            fontSize: '17px',
            lineHeight: 1.65,
            margin: '12px 0 0',
            paddingLeft: '22px',
            color: '#535353',
          }}
        >
          <li style={{ marginBottom: '12px' }}>
            <strong style={{ color: '#000' }}>AA</strong> — Use for normal text (4.5:1 contrast ratio)
          </li>
          <li>
            <strong style={{ color: '#000' }}>AAA</strong> — Use for large text or critical content (7:1 contrast ratio)
          </li>
        </ul>
      </section>

      <section>
        <h2 style={h2}>Semantic meaning</h2>
        <ul
          style={{
            fontSize: '17px',
            lineHeight: 1.65,
            margin: '12px 0 0',
            paddingLeft: '22px',
            color: '#535353',
          }}
        >
        <li style={{ marginBottom: '12px' }}>
          <strong style={{ color: '#000' }}>Primary</strong> — Main actions, links, and brand elements
        </li>
        <li style={{ marginBottom: '12px' }}>
          <strong style={{ color: '#000' }}>Neutral</strong> — Backgrounds, borders, disabled states, secondary text
        </li>
        <li style={{ marginBottom: '12px' }}>
          <strong style={{ color: '#000' }}>Green</strong> — Success, confirmations, positive states
        </li>
        <li style={{ marginBottom: '12px' }}>
          <strong style={{ color: '#000' }}>Red</strong> — Errors, danger, destructive actions
        </li>
        <li style={{ marginBottom: '12px' }}>
          <strong style={{ color: '#000' }}>Yellow</strong> — Warnings and caution
        </li>
        <li style={{ marginBottom: '12px' }}>
          <strong style={{ color: '#000' }}>Orange</strong> — Warnings, highlights, in-progress states
        </li>
        <li>
          <strong style={{ color: '#000' }}>Blue</strong> — Information and helpful tips
        </li>
      </ul>
      </section>
    </div>
  ),
};

