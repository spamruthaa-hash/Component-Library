import type { Meta, StoryObj } from '@storybook/react';
import { Breadcrumb } from './Breadcrumb';

const meta = {
  title: 'Components/Breadcrumb',
  component: Breadcrumb,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  argTypes: {
    separator: {
      control: 'inline-radio',
      options: ['slash', 'chevron'],
    },
  },
} satisfies Meta<typeof Breadcrumb>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    items: [
      { label: 'Home', href: '#' },
      { label: 'Projects', href: '#' },
      { label: 'Colophon', current: true },
    ],
  },
};

export const ChevronSeparator: Story = {
  args: {
    separator: 'chevron',
    items: [
      { label: 'Dashboard', href: '#' },
      { label: 'Settings', href: '#' },
      { label: 'Profile', current: true },
    ],
  },
};

export const LongPath: Story = {
  args: {
    items: [
      { label: 'Home', href: '#' },
      { label: 'Library', href: '#' },
      { label: 'Foundation', href: '#' },
      { label: 'Colors', href: '#' },
      { label: 'Brand', current: true },
    ],
  },
};
