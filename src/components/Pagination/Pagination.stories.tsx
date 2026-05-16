import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { Pagination } from './Pagination';

const meta = {
  title: 'Components/Pagination',
  component: Pagination,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  args: {
    onPageChange: fn(),
  },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    currentPage: 3,
    totalPages: 10,
  },
};

export const FewPages: Story = {
  args: {
    currentPage: 2,
    totalPages: 4,
  },
};

export const Interactive: Story = {
  args: {
    currentPage: 1,
    totalPages: 12,
  },
  render: function Render() {
    const [page, setPage] = useState(1);
    return (
      <div className="space-y-4 text-center">
        <Pagination currentPage={page} totalPages={12} onPageChange={setPage} />
        <p className="text-sm text-gray-600">Page {page} of 12</p>
      </div>
    );
  },
};
