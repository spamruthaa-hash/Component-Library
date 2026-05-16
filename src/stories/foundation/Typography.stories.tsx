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

const meta: Meta = {
  title: 'Foundation/Typography',
  parameters: foundationDocsParameters,
};

export default meta;

const scaleRow: React.CSSProperties = {
  borderBottom: '1px solid #e8e8e8',
  padding: '16px 0',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: '8px',
  maxWidth: '720px',
};

const scaleMeta: React.CSSProperties = {
  fontSize: '12px',
  color: '#6b6b6b',
  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
};

export const FontFamily = {
  render: () => (
    <div style={foundationPage}>
      <h1 style={foundationH1}>Font Family</h1>
      <p style={foundationLead}>Primary typeface for all text content across the system.</p>
      <div style={{ maxWidth: '720px' }}>
        <p style={{ fontFamily: 'Source Sans Pro, sans-serif', fontSize: '32px', margin: '0 0 8px', fontWeight: 600 }}>
          Source Sans Pro
        </p>
        <p style={foundationCaption}>Primary typeface for all text content</p>
      </div>
    </div>
  ),
};

export const FontWeights = {
  render: () => (
    <div style={foundationPage}>
      <h1 style={foundationH1}>Font Weights</h1>
      <p style={foundationLead}>Weight tokens for body copy, emphasis, and headings.</p>
      <div style={foundationRow}>
        <div>
          <p style={{ fontSize: '24px', fontWeight: 400, margin: '0 0 6px' }}>Regular (400)</p>
          <p style={foundationCaption}>Body text, descriptions</p>
        </div>
        <div>
          <p style={{ fontSize: '24px', fontWeight: 600, margin: '0 0 6px' }}>SemiBold (600)</p>
          <p style={foundationCaption}>Subheadings, emphasis</p>
        </div>
        <div>
          <p style={{ fontSize: '24px', fontWeight: 700, margin: '0 0 6px' }}>Bold (700)</p>
          <p style={foundationCaption}>Headings, important text</p>
        </div>
      </div>
    </div>
  ),
};

export const FontSizeScale = {
  render: () => (
    <div style={foundationPage}>
      <h1 style={foundationH1}>Font Size Scale</h1>
      <p style={foundationLead}>A harmonious scale from 12px to 28px for consistent hierarchy.</p>

      <div style={{ maxWidth: '720px' }}>
        {[
          { size: '12px', label: 'XXS', usage: 'Caption text' },
          { size: '14px', label: 'XS', usage: 'Small text, labels' },
          { size: '16px', label: 'S', usage: 'Body text, paragraphs' },
          { size: '18px', label: 'M', usage: 'Emphasized body text' },
          { size: '20px', label: 'L', usage: 'Small heading' },
          { size: '22px', label: 'XL', usage: 'Subheading' },
          { size: '24px', label: 'XXL', usage: 'Section heading' },
          { size: '26px', label: 'XXXL', usage: 'Page heading' },
          { size: '28px', label: 'XXXXL', usage: 'Hero heading' },
        ].map(({ size, label, usage }) => (
          <div key={label} style={scaleRow}>
            <span style={{ fontSize: size, lineHeight: 1.35 }}>The quick brown fox jumps over the lazy dog</span>
            <p style={{ ...foundationCaption, fontSize: '13px', margin: 0 }}>{usage}</p>
            <code style={scaleMeta}>
              {label} — {size}
            </code>
          </div>
        ))}
      </div>
    </div>
  ),
};

export const LineHeights = {
  render: () => (
    <div style={foundationPage}>
      <h1 style={foundationH1}>Line Heights</h1>
      <p style={foundationLead}>Optimized line heights for readability across different text sizes.</p>

      <table style={{ width: '100%', maxWidth: '720px', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #e0e0e0' }}>
            <th style={{ padding: '10px 12px 10px 0', textAlign: 'left', fontSize: '14px' }}>Size</th>
            <th style={{ padding: '10px 12px', textAlign: 'left', fontSize: '14px' }}>Value</th>
            <th style={{ padding: '10px 0 10px 12px', textAlign: 'left', fontSize: '14px' }}>Usage</th>
          </tr>
        </thead>
        <tbody>
          {[
            { size: 'XXXS', value: '8px', usage: 'Compact UI elements' },
            { size: 'XXS', value: '12px', usage: 'Dense text layouts' },
            { size: 'XS', value: '16px', usage: 'Captions, labels' },
            { size: 'S', value: '20px', usage: 'Small body text' },
            { size: 'M', value: '24px', usage: 'Body text, paragraphs' },
            { size: 'L', value: '32px', usage: 'Large body text' },
            { size: 'XL', value: '40px', usage: 'Small headings' },
            { size: 'XXL', value: '44px', usage: 'Medium headings' },
            { size: 'XXXL', value: '48px', usage: 'Large headings' },
            { size: 'XXXXL', value: '52px', usage: 'Hero headings' },
          ].map(({ size, value, usage }) => (
            <tr key={size} style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '10px 12px 10px 0' }}>
                <code>{size}</code>
              </td>
              <td style={{ padding: '10px 12px' }}>{value}</td>
              <td style={{ padding: '10px 0 10px 12px', color: '#535353' }}>{usage}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  ),
};

export const TypographyExamples = {
  render: () => (
    <div style={foundationPage}>
      <h1 style={foundationH1}>Typography Examples</h1>
      <p style={foundationLead}>How heading and body styles work together in real content.</p>

      <section style={{ marginBottom: '48px', maxWidth: '720px' }}>
        <h2 style={foundationH2}>Heading hierarchy</h2>
        <h1 style={{ fontSize: '28px', fontWeight: 700, lineHeight: '52px', margin: '0 0 16px' }}>
          H1: Main page heading
        </h1>
        <h2 style={{ fontSize: '24px', fontWeight: 700, lineHeight: '44px', margin: '0 0 12px' }}>
          H2: Section heading
        </h2>
        <h3 style={{ fontSize: '20px', fontWeight: 600, lineHeight: '32px', margin: '0 0 8px' }}>
          H3: Subsection heading
        </h3>
        <h4 style={{ fontSize: '18px', fontWeight: 600, lineHeight: '24px', margin: 0 }}>
          H4: Small heading
        </h4>
      </section>

      <section style={{ marginBottom: '48px', maxWidth: '720px' }}>
        <h2 style={foundationH2}>Body text</h2>
        <p style={{ fontSize: '17px', lineHeight: 1.65, margin: '0 0 16px', color: '#535353' }}>
          Regular body text is set at 16px with a line height of 24px for optimal readability. This provides a
          comfortable reading experience for longer content.
        </p>
        <p style={{ fontSize: '15px', lineHeight: 1.55, color: '#6b6b6b', margin: 0 }}>
          Secondary text uses 14px with a line height of 20px and a muted color. Perfect for supporting information
          and metadata.
        </p>
      </section>

      <section style={{ maxWidth: '720px' }}>
        <h2 style={foundationH2}>Usage guidelines</h2>
        <ul style={{ fontSize: '17px', lineHeight: 1.65, margin: '12px 0 0', paddingLeft: '22px', color: '#535353' }}>
          <li style={{ marginBottom: '12px' }}>Use consistent heading levels to establish clear content hierarchy</li>
          <li style={{ marginBottom: '12px' }}>Keep line length between 50–75 characters for optimal readability</li>
          <li style={{ marginBottom: '12px' }}>Use line-height M (24px) for body text (16px font size)</li>
          <li>Maintain minimum font size of 14px for body text</li>
        </ul>
      </section>
    </div>
  ),
};
