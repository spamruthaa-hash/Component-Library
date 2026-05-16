import React from 'react';
import type { Meta } from '@storybook/react';
import {
  foundationCaption,
  foundationDocsParameters,
  foundationH1,
  foundationH2,
  foundationLead,
  foundationPage,
  foundationRow,
} from './foundationStoryLayout';
import { tailwindInsetShadows, tailwindOuterShadows, type ElevationToken } from './elevationTokens';

const meta: Meta = {
  title: 'Foundation/Elevation',
  parameters: foundationDocsParameters,
};

export default meta;

const previewSurface: React.CSSProperties = {
  backgroundColor: '#f6f7f7',
  borderRadius: '12px',
  padding: '32px 24px',
  marginBottom: '8px',
};

const swatchCard: React.CSSProperties = {
  width: '128px',
  height: '88px',
  backgroundColor: '#ffffff',
  borderRadius: '8px',
  flexShrink: 0,
};

const tokenBadge: React.CSSProperties = {
  display: 'inline-block',
  marginTop: '8px',
  padding: '3px 8px',
  fontSize: '11px',
  fontWeight: 600,
  color: '#1c40ca',
  backgroundColor: '#EDF0FD',
  border: '1px solid #ACBDFE',
  borderRadius: '4px',
  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
};

const ShadowSwatch = ({ token }: { token: ElevationToken }) => (
  <div style={{ width: '160px', flexShrink: 0 }}>
    <div style={previewSurface}>
      <div style={{ ...swatchCard, boxShadow: token.value }} />
    </div>
    <p style={{ margin: '12px 0 0', fontSize: '14px', fontWeight: 600, color: '#000000', lineHeight: 1.35 }}>
      {token.token}
    </p>
    <span style={tokenBadge}>{token.className}</span>
    <p
      style={{
        ...foundationCaption,
        marginTop: '8px',
        fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
        fontSize: '11px',
        lineHeight: 1.45,
        wordBreak: 'break-word',
      }}
    >
      {token.value}
    </p>
    <p style={{ ...foundationCaption, marginTop: '6px' }}>{token.usage}</p>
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
    <h2 style={foundationH2}>{title}</h2>
    {description ? (
      <p style={{ ...foundationLead, fontSize: '15px', marginBottom: '24px' }}>{description}</p>
    ) : null}
    <div style={foundationRow}>{children}</div>
  </section>
);

export const ShadowScale = {
  render: () => (
    <div style={foundationPage}>
      <h1 style={foundationH1}>Shadow scale</h1>
      <p style={foundationLead}>
        Outer box shadows from the Tailwind CSS default theme. Map these tokens to surface hierarchy in product UI.
      </p>
      <div style={foundationRow}>
        {tailwindOuterShadows.map((token) => (
          <ShadowSwatch key={token.token} token={token} />
        ))}
      </div>
    </div>
  ),
};

export const InsetShadows = {
  render: () => (
    <div style={foundationPage}>
      <h1 style={foundationH1}>Inset shadows</h1>
      <p style={foundationLead}>
        Tailwind inset shadow utilities for recessed surfaces, inputs, and pressed states.
      </p>
      <div style={foundationRow}>
        {tailwindInsetShadows.map((token) => (
          <ShadowSwatch key={token.token} token={token} />
        ))}
      </div>
    </div>
  ),
};

export const UsageExamples = {
  render: () => (
    <div style={foundationPage}>
      <h1 style={foundationH1}>Usage examples</h1>
      <p style={foundationLead}>Recommended elevation levels for common UI patterns.</p>

      <Section title="Cards & panels">
        <div style={{ width: '200px' }}>
          <div
            style={{
              ...swatchCard,
              width: '100%',
              height: 'auto',
              minHeight: '72px',
              padding: '16px',
              boxShadow: tailwindOuterShadows.find((t) => t.token === 'shadow-sm')!.value,
            }}
          >
            <p style={{ margin: 0, fontWeight: 600, fontSize: '14px' }}>Card</p>
            <p style={{ ...foundationCaption, marginTop: '4px' }}>shadow-sm</p>
          </div>
        </div>
        <div style={{ width: '200px' }}>
          <div
            style={{
              ...swatchCard,
              width: '100%',
              height: 'auto',
              minHeight: '72px',
              padding: '16px',
              boxShadow: tailwindOuterShadows.find((t) => t.token === 'shadow-md')!.value,
            }}
          >
            <p style={{ margin: 0, fontWeight: 600, fontSize: '14px' }}>Raised card</p>
            <p style={{ ...foundationCaption, marginTop: '4px' }}>shadow-md</p>
          </div>
        </div>
      </Section>

      <Section title="Overlays" divided>
        <div style={{ width: '220px' }}>
          <div
            style={{
              ...swatchCard,
              width: '100%',
              height: 'auto',
              minHeight: '80px',
              padding: '16px',
              boxShadow: tailwindOuterShadows.find((t) => t.token === 'shadow-lg')!.value,
            }}
          >
            <p style={{ margin: 0, fontWeight: 600, fontSize: '14px' }}>Modal / drawer</p>
            <p style={{ ...foundationCaption, marginTop: '4px' }}>shadow-lg</p>
          </div>
        </div>
        <div style={{ width: '220px' }}>
          <div
            style={{
              ...swatchCard,
              width: '100%',
              height: 'auto',
              minHeight: '80px',
              padding: '16px',
              boxShadow: tailwindOuterShadows.find((t) => t.token === 'shadow-xl')!.value,
            }}
          >
            <p style={{ margin: 0, fontWeight: 600, fontSize: '14px' }}>Dialog</p>
            <p style={{ ...foundationCaption, marginTop: '4px' }}>shadow-xl</p>
          </div>
        </div>
      </Section>

      <section style={{ maxWidth: '720px' }}>
        <h2 style={foundationH2}>Guidelines</h2>
        <ul style={{ fontSize: '17px', lineHeight: 1.65, margin: '12px 0 0', paddingLeft: '22px', color: '#535353' }}>
          <li style={{ marginBottom: '12px' }}>
            Use <strong style={{ color: '#000' }}>shadow-sm</strong> through <strong style={{ color: '#000' }}>shadow-md</strong>{' '}
            for in-page elevation (cards, menus).
          </li>
          <li style={{ marginBottom: '12px' }}>
            Reserve <strong style={{ color: '#000' }}>shadow-lg</strong> and above for overlays that sit above page content.
          </li>
          <li style={{ marginBottom: '12px' }}>
            Apply <strong style={{ color: '#000' }}>inset-shadow-*</strong> tokens for inputs and depressed surfaces — not outer shadows.
          </li>
          <li>
            Prefer Tailwind utilities (e.g. <code style={{ fontSize: '14px' }}>shadow-md</code>) so elevation stays aligned with the
            design token source.
          </li>
        </ul>
      </section>
    </div>
  ),
};
