import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { Radio } from './Radio';

const meta = {
  title: 'Components/Radio',
  component: Radio,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    checked: { 
      control: 'boolean',
      description: 'Selected state',
    },
    disabled: { 
      control: 'boolean',
      description: 'Disabled state',
    },
  },
  args: {
    label: 'Radio',
    checked: true,
    name: 'radio-story',
    onChange: fn(),
  },
} satisfies Meta<typeof Radio>;

export default meta;
type Story = StoryObj<typeof meta>;

// ===== Quick Examples =====
export const Selected: Story = {
  args: {
    checked: true,
    label: 'Selected option',
  },
};

export const Unselected: Story = {
  args: {
    checked: false,
    label: 'Unselected option',
  },
};

export const Disabled: Story = {
  args: {
    checked: true,
    disabled: true,
    label: 'Cannot be changed',
  },
};

// ===== 🎮 Interactive Playground =====
export const Playground: Story = {
  render: () => {
    const [plan, setPlan] = useState('monthly');
    const [paymentMethod, setPaymentMethod] = useState('card');
    
    return (
      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
        <div>
          <h4 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: '600' }}>Billing Cycle</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <Radio 
              checked={plan === 'monthly'} 
              onChange={() => setPlan('monthly')} 
              name="plan"
              value="monthly"
              label="Monthly ($10/mo)"
            />
            <Radio 
              checked={plan === 'yearly'} 
              onChange={() => setPlan('yearly')} 
              name="plan"
              value="yearly"
              label="Yearly ($100/yr - Save 17%)"
            />
          </div>
        </div>

        <div>
          <h4 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: '600' }}>Payment Method</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <Radio 
              checked={paymentMethod === 'card'} 
              onChange={() => setPaymentMethod('card')} 
              name="payment"
              value="card"
              label="Credit Card"
            />
            <Radio 
              checked={paymentMethod === 'paypal'} 
              onChange={() => setPaymentMethod('paypal')} 
              name="payment"
              value="paypal"
              label="PayPal"
            />
            <Radio 
              checked={paymentMethod === 'bank'} 
              onChange={() => setPaymentMethod('bank')} 
              name="payment"
              value="bank"
              label="Bank Transfer"
            />
          </div>
        </div>
      </div>
    );
  },
};

// ===== Design System Matrix =====
export const DesignSystemMatrix: Story = {
  render: () => (
    <div style={{ padding: '20px' }}>
      <h3 style={{ marginBottom: '20px' }}>States Matrix</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'auto repeat(2, 160px)', gap: '20px', alignItems: 'center' }}>
        <div />
        <strong>Selected</strong>
        <strong>Unselected</strong>

        <strong>Default</strong>
        <Radio checked onChange={fn()} label="Selected" name="radio-default" />
        <Radio onChange={fn()} label="Unselected" name="radio-default" />

        <strong>Hover</strong>
        <div>
          <Radio checked onChange={fn()} label="Selected" name="radio-hover" />
          <p style={{ fontSize: '10px', margin: '4px 0 0 0', color: '#666' }}>Hover to see</p>
        </div>
        <div>
          <Radio onChange={fn()} label="Unselected" name="radio-hover" />
          <p style={{ fontSize: '10px', margin: '4px 0 0 0', color: '#666' }}>Hover to see</p>
        </div>

        <strong>Focus</strong>
        <div>
          <Radio checked onChange={fn()} label="Selected" name="radio-focus" />
          <p style={{ fontSize: '10px', margin: '4px 0 0 0', color: '#666' }}>Tab to focus</p>
        </div>
        <div>
          <Radio onChange={fn()} label="Unselected" name="radio-focus" />
          <p style={{ fontSize: '10px', margin: '4px 0 0 0', color: '#666' }}>Tab to focus</p>
        </div>

        <strong>Disabled</strong>
        <Radio checked disabled label="Selected" name="radio-disabled" />
        <Radio disabled label="Unselected" name="radio-disabled" />
      </div>
    </div>
  ),
};
