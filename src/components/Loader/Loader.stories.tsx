import type { Meta, StoryObj } from '@storybook/react';
import { Loader } from './Loader';

const meta = {
  title: 'Components/Loader',
  component: Loader,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    variant: { control: 'inline-radio', options: ['brand', 'neutral', 'white'] },
  },
} satisfies Meta<typeof Loader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Brand: Story = {
  args: { size: 'md', variant: 'brand' },
};

export const Sizes: Story = {
  args: { size: 'md', variant: 'brand' },
  render: () => (
    <div className="flex items-end gap-8">
      <Loader size="sm" />
      <Loader size="md" />
      <Loader size="lg" />
    </div>
  ),
};

export const Neutral: Story = {
  args: { variant: 'neutral', size: 'md' },
};

export const OnDarkBackground: Story = {
  args: { variant: 'white', size: 'lg', label: 'Loading content' },
  render: () => (
    <div className="rounded-lg bg-gray-900 px-12 py-10">
      <Loader variant="white" size="lg" label="Loading content" />
    </div>
  ),
  parameters: {
    backgrounds: { default: 'dark' },
  },
};
