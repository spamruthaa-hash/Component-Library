import React from 'react';
import type { Meta } from '@storybook/react';

const meta: Meta = {
  title: 'Introduction',
  parameters: {
    layout: 'fullscreen',
    controls: { disable: true },
    docs: { controls: { disable: true } },
    previewTabs: {
      canvas: { hidden: true },
      'storybook/controls/panel': { hidden: true },
    },
    viewMode: 'docs',
  },
};

export default meta;

const colors = {
  heading: '#000000',
  body: '#4a4a4a',
  muted: '#6b5b52',
  link: '#1c40ca',
  linkHover: '#04239a',
  border: '#e8e0d8',
  versionBg: '#EDF0FD',
  versionBorder: '#ACBDFE',
};

const pageStyle: React.CSSProperties = {
  fontFamily: "'Source Sans Pro', sans-serif",
  width: '100%',
  maxWidth: '720px',
  margin: '0 auto',
  padding: '48px 32px 80px',
  color: colors.body,
  textAlign: 'left',
  boxSizing: 'border-box',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
};

const sectionStyle: React.CSSProperties = {
  marginBottom: '48px',
  width: '100%',
  maxWidth: '640px',
  textAlign: 'left',
};

const h2Style: React.CSSProperties = {
  fontSize: '20px',
  fontWeight: 600,
  color: colors.heading,
  margin: '0 0 16px',
  lineHeight: 1.35,
  letterSpacing: '-0.01em',
};

const paragraphStyle: React.CSSProperties = {
  fontSize: '17px',
  lineHeight: 1.65,
  margin: '0 0 14px',
  color: colors.body,
  width: '100%',
};

const DummyLink = ({ children }: { children: React.ReactNode }) => (
  <a
    href="#"
    onClick={(e) => e.preventDefault()}
    style={{
      color: colors.link,
      textDecoration: 'underline',
      textUnderlineOffset: '3px',
      fontWeight: 600,
      fontSize: '16px',
      cursor: 'pointer',
    }}
    onMouseEnter={(e) => {
      (e.currentTarget as HTMLAnchorElement).style.color = colors.linkHover;
    }}
    onMouseLeave={(e) => {
      (e.currentTarget as HTMLAnchorElement).style.color = colors.link;
    }}
  >
    {children}
  </a>
);

export const Welcome = {
  parameters: {
    controls: { disable: true },
    docs: { controls: { disable: true } },
  },
  render: () => (
    <div style={pageStyle}>
      <img
        src="/Cover.png?v=20260516"
        alt="Colophon Design System"
        style={{
          display: 'block',
          width: '100%',
          maxWidth: '640px',
          height: 'auto',
          margin: '0 auto 40px',
          borderRadius: '6px',
        }}
      />

      <section style={sectionStyle}>
        <h2 style={h2Style}>What is Colophon?</h2>
        <p style={{ ...paragraphStyle, marginBottom: 0 }}>
          Colophon is TNQ&apos;s cross-platform design system built for next-generation of TNQ products.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>Origin of the word</h2>
        <p style={paragraphStyle}>
          Traditionally, a colophon is a note found at the end of a publication that captures details
          about its creation, including the craftsmanship, tools, and intent behind the work.
        </p>
        <p style={{ ...paragraphStyle, marginBottom: 0 }}>
          At TNQ, Colophon represents the same idea in digital form. It is a system that documents,
          standardizes, and shapes how products are thoughtfully designed and built.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>Links</h2>
        <ul
          style={{
            listStyle: 'none',
            margin: 0,
            padding: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: '12px',
          }}
        >
          <li>
            <DummyLink>Figma</DummyLink>
          </li>
          <li>
            <DummyLink>Documentation</DummyLink>
          </li>
        </ul>
      </section>

      <section style={{ ...sectionStyle, marginBottom: 0 }}>
        <h2 style={h2Style}>Versions</h2>
        <div
          style={{
            border: `1px solid ${colors.versionBorder}`,
            borderRadius: '8px',
            padding: '24px 28px',
            backgroundColor: colors.versionBg,
            maxWidth: '62ch',
            width: '100%',
            margin: 0,
            textAlign: 'left',
            boxSizing: 'border-box',
          }}
        >
          <p
            style={{
              margin: '0 0 10px',
              fontSize: '20px',
              fontWeight: 700,
              color: colors.heading,
              letterSpacing: '-0.02em',
              lineHeight: 1.3,
            }}
          >
            V1.2
          </p>
          <p style={{ ...paragraphStyle, marginBottom: 0, fontSize: '16px', lineHeight: 1.6 }}>
            Introducing expanded component foundations, improved accessibility standards, refined
            interaction patterns, and enhanced support for scalable cross-platform experiences.
          </p>
        </div>
      </section>
    </div>
  ),
};
