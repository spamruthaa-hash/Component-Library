import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import type { ReactNode } from 'react';
import { Button } from '../Button';
import { Form, FormActions, FormField, FormSection } from './Form';

const inputClass =
  'block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-brand-600 focus:outline-none focus:ring-1 focus:ring-brand-600 disabled:cursor-not-allowed disabled:bg-gray-50';

const meta = {
  title: 'Components/Form',
  component: Form,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  args: {
    children: null as unknown as ReactNode,
    onSubmit: fn(),
  },
} satisfies Meta<typeof Form>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Form onSubmit={(e) => e.preventDefault()}>
      <FormSection title="Account" description="Basic profile information.">
        <FormField label="Full name" htmlFor="name" required>
          <input id="name" name="name" type="text" className={inputClass} placeholder="Jane Doe" />
        </FormField>
        <FormField label="Email" htmlFor="email" required hint="We’ll never share your email.">
          <input id="email" name="email" type="email" className={inputClass} placeholder="you@example.com" />
        </FormField>
      </FormSection>
      <FormActions>
        <button
          type="button"
          className="rounded-md px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100"
        >
          Cancel
        </button>
        <Button type="primary" buttonType="submit">
          Save
        </Button>
      </FormActions>
    </Form>
  ),
};

export const WithError: Story = {
  render: () => (
    <Form onSubmit={fn()}>
      <FormField label="Username" htmlFor="username" required error="Username is already taken.">
        <input id="username" name="username" type="text" className={`${inputClass} border-red-500 focus:border-red-500 focus:ring-red-500`} defaultValue="jane" />
      </FormField>
      <FormActions align="end">
        <Button type="primary" buttonType="submit">
          Try again
        </Button>
      </FormActions>
    </Form>
  ),
};
