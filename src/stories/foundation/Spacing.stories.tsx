import type { CSSProperties } from 'react';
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

const meta: Meta = {
  title: 'Foundation/Spacing',
  parameters: foundationDocsParameters,
};

export default meta;

const tokenRow: CSSProperties = {
  marginBottom: '28px',
  maxWidth: '720px',
};

export const GapSizes = {
  render: () => (
    <div style={foundationPage}>
      <h1 style={foundationH1}>Gap Sizes</h1>
      <p style={foundationLead}>Use these spacing values for margins, padding, and gaps between elements.</p>

      <div>
        {[
          { size: '4px', label: 'XXXS', usage: 'Minimal spacing, tight layouts' },
          { size: '8px', label: 'XXS', usage: 'Small spacing, compact elements' },
          { size: '12px', label: 'XS', usage: 'Dense layouts, related items' },
          { size: '16px', label: 'S', usage: 'Standard spacing, component padding' },
          { size: '20px', label: 'M', usage: 'Comfortable spacing, sections' },
          { size: '24px', label: 'L', usage: 'Generous spacing, content separation' },
        ].map(({ size, label, usage }) => (
          <div key={label} style={tokenRow}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', justifyContent: 'flex-start' }}>
              <div style={{ width: size, height: '40px', backgroundColor: '#5D7DF6', flexShrink: 0 }} />
              <div>
                <p style={{ margin: 0, fontWeight: 600, fontSize: '15px' }}>
                  {label} — {size}
                </p>
                <p style={{ ...foundationCaption, marginTop: '4px' }}>{usage}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  ),
};

export const StrokeWidths = {
  render: () => (
    <div style={foundationPage}>
      <h1 style={foundationH1}>Stroke Widths</h1>
      <p style={foundationLead}>Border and divider line widths for UI elements.</p>

      <div>
        {[
          { width: '1px', label: 'S', usage: 'Subtle borders, dividers, input outlines' },
          { width: '2px', label: 'M', usage: 'Standard borders, focus indicators' },
          { width: '4px', label: 'L', usage: 'Emphasized borders, progress indicators' },
        ].map(({ width, label, usage }) => (
          <div key={label} style={tokenRow}>
            <div style={{ height: width, backgroundColor: '#5D7DF6', marginBottom: '10px', width: '320px', maxWidth: '100%' }} />
            <p style={{ margin: 0, fontWeight: 600, fontSize: '15px' }}>
              {label} — {width}
            </p>
            <p style={{ ...foundationCaption, marginTop: '4px' }}>{usage}</p>
          </div>
        ))}
      </div>
    </div>
  ),
};

export const CornerRadius = {
  render: () => (
    <div style={foundationPage}>
      <h1 style={foundationH1}>Corner Radius</h1>
      <p style={foundationLead}>Border radius values for creating rounded corners.</p>

      <div style={foundationRow}>
        {[
          { radius: '4px', label: 'S', usage: 'Subtle rounding' },
          { radius: '8px', label: 'M', usage: 'Standard buttons' },
          { radius: '12px', label: 'L', usage: 'Cards, panels' },
          { radius: '16px', label: 'XL', usage: 'Large cards' },
          { radius: '20px', label: 'XXL', usage: 'Prominent elements' },
        ].map(({ radius, label, usage }) => (
          <div key={label}>
            <div
              style={{
                width: '100px',
                height: '100px',
                backgroundColor: '#E6ECFD',
                border: '2px solid #5D7DF6',
                borderRadius: radius,
                marginBottom: '10px',
              }}
            />
            <p style={{ margin: 0, fontWeight: 600, fontSize: '15px' }}>
              {label} — {radius}
            </p>
            <p style={{ ...foundationCaption, marginTop: '4px' }}>{usage}</p>
          </div>
        ))}
      </div>
    </div>
  ),
};

export const SpacingExamples = {
  render: () => (
    <div style={foundationPage}>
      <h1 style={foundationH1}>Spacing Examples</h1>
      <p style={foundationLead}>Common padding and gap patterns used in components and layouts.</p>

      <section style={{ marginBottom: '48px', maxWidth: '720px' }}>
        <h2 style={foundationH2}>Component padding</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'flex-start' }}>
          <div style={{ border: '2px solid #5D7DF6', borderRadius: '8px', padding: '8px', backgroundColor: '#f9f9f9' }}>
            <p style={{ margin: 0, fontSize: '14px' }}>Compact: 8px padding</p>
          </div>
          <div style={{ border: '2px solid #5D7DF6', borderRadius: '8px', padding: '16px', backgroundColor: '#f9f9f9' }}>
            <p style={{ margin: 0, fontSize: '14px' }}>Standard: 16px padding</p>
          </div>
          <div style={{ border: '2px solid #5D7DF6', borderRadius: '8px', padding: '24px', backgroundColor: '#f9f9f9' }}>
            <p style={{ margin: 0, fontSize: '14px' }}>Spacious: 24px padding</p>
          </div>
        </div>
      </section>

      <section style={{ marginBottom: '48px', maxWidth: '720px' }}>
        <h2 style={foundationH2}>Layout gaps</h2>
        <p style={{ fontWeight: 600, marginBottom: '12px', fontSize: '15px' }}>Gap: 8px (XXS)</p>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', justifyContent: 'flex-start', maxWidth: '480px' }}>
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              style={{ width: '120px', height: '60px', backgroundColor: '#E6ECFD', border: '1px solid #5D7DF6', borderRadius: '4px' }}
            />
          ))}
        </div>
        <p style={{ fontWeight: 600, marginBottom: '12px', fontSize: '15px' }}>Gap: 16px (S)</p>
        <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', justifyContent: 'flex-start', maxWidth: '480px' }}>
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              style={{ width: '120px', height: '60px', backgroundColor: '#E6ECFD', border: '1px solid #5D7DF6', borderRadius: '4px' }}
            />
          ))}
        </div>
        <p style={{ fontWeight: 600, marginBottom: '12px', fontSize: '15px' }}>Gap: 24px (L)</p>
        <div style={{ display: 'flex', gap: '24px', justifyContent: 'flex-start', maxWidth: '480px' }}>
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              style={{ width: '120px', height: '60px', backgroundColor: '#E6ECFD', border: '1px solid #5D7DF6', borderRadius: '4px' }}
            />
          ))}
        </div>
      </section>

      <section style={{ maxWidth: '720px' }}>
        <h2 style={foundationH2}>Usage guidelines</h2>
        <ul style={{ fontSize: '17px', lineHeight: 1.65, margin: '12px 0 0', paddingLeft: '22px', color: '#535353' }}>
          <li style={{ marginBottom: '12px' }}>Always use values from the spacing scale</li>
          <li style={{ marginBottom: '12px' }}>Use larger spacing (M, L) to separate unrelated content</li>
          <li style={{ marginBottom: '12px' }}>Use smaller spacing (XXXS, XXS, XS) for related items</li>
          <li style={{ marginBottom: '12px' }}>Button padding: S (16px) vertical, S–M (16–20px) horizontal</li>
          <li>Card padding: M–L (20–24px) all sides</li>
        </ul>
      </section>
    </div>
  ),
};
