import type { Meta, StoryObj } from '@storybook/react';
import { Accordion } from './Accordion';

const sampleItems = [
  {
    id: '1',
    title: 'What is Colophon?',
    content:
      'Colophon is TNQ’s cross-platform design system for building consistent, accessible product experiences.',
  },
  {
    id: '2',
    title: 'How do I use these components?',
    content:
      'Import components from the design system package and compose them with your application logic. Styles use Tailwind utility classes.',
  },
  {
    id: '3',
    title: 'Can I customize tokens?',
    content: 'Yes — extend the Tailwind theme in your app or override CSS variables to match your brand.',
  },
];

const meta = {
  title: 'Components/Accordion',
  component: Accordion,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    items: sampleItems,
    defaultOpenIds: ['1'],
  },
};

export const AllowMultiple: Story = {
  args: {
    items: sampleItems,
    allowMultiple: true,
    defaultOpenIds: ['1', '2'],
  },
};

export const WithDisabledItem: Story = {
  args: {
    items: [
      ...sampleItems.slice(0, 2),
      { ...sampleItems[2], disabled: true },
    ],
    defaultOpenIds: ['1'],
  },
};
