import type { CSSProperties } from 'react';
import type { Meta } from '@storybook/react';

export const foundationDocsParameters: Meta['parameters'] = {
  layout: 'fullscreen',
  controls: { disable: true },
  docs: { controls: { disable: true } },
  previewTabs: {
    canvas: { hidden: true },
  },
  viewMode: 'docs',
};

export const foundationPage: CSSProperties = {
  fontFamily: "'Source Sans Pro', sans-serif",
  width: '100%',
  maxWidth: '960px',
  margin: 0,
  padding: '48px 32px 80px',
  textAlign: 'left',
  boxSizing: 'border-box',
};

export const foundationH1: CSSProperties = {
  fontSize: '32px',
  fontWeight: 700,
  color: '#000000',
  margin: '0 0 12px',
  lineHeight: 1.2,
  letterSpacing: '-0.02em',
};

export const foundationLead: CSSProperties = {
  fontSize: '17px',
  lineHeight: 1.6,
  color: '#535353',
  margin: '0 0 40px',
  maxWidth: '56ch',
};

export const foundationH2: CSSProperties = {
  fontSize: '18px',
  fontWeight: 600,
  color: '#000000',
  margin: '0 0 16px',
  lineHeight: 1.35,
  letterSpacing: '-0.01em',
};

export const foundationCaption: CSSProperties = {
  fontSize: '14px',
  lineHeight: 1.5,
  color: '#6b6b6b',
  margin: 0,
};

export const foundationRow: CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '32px 40px',
  justifyContent: 'flex-start',
  alignItems: 'flex-start',
};
