import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { Checkbox } from './Checkbox';

const meta = {
  title: 'Components/Checkbox',
  component: Checkbox,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    checked: { 
      control: 'boolean',
      description: 'Checked state',
    },
    indeterminate: { 
      control: 'boolean',
      description: 'Intermediate state (partially checked)',
    },
    disabled: { 
      control: 'boolean',
      description: 'Disabled state',
    },
  },
  args: {
    label: 'Checkbox',
    checked: true,
    onChange: fn(),
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

// ===== Quick Examples =====
export const Checked: Story = {
  args: {
    checked: true,
    label: 'Accept terms and conditions',
  },
};

export const Unchecked: Story = {
  args: {
    checked: false,
    label: 'Subscribe to newsletter',
  },
};

export const Indeterminate: Story = {
  args: {
    checked: false,
    indeterminate: true,
    label: 'Select all (some selected)',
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
    const [accepted, setAccepted] = useState(false);
    const [newsletter, setNewsletter] = useState(true);
    const [notifications, setNotifications] = useState(false);
    
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <Checkbox 
          checked={accepted} 
          onChange={(e) => setAccepted(e.target.checked)} 
          label="I accept the terms and conditions"
        />
        <Checkbox 
          checked={newsletter} 
          onChange={(e) => setNewsletter(e.target.checked)} 
          label="Send me promotional emails"
        />
        <Checkbox 
          checked={notifications} 
          onChange={(e) => setNotifications(e.target.checked)} 
          label="Enable push notifications"
        />
      </div>
    );
  },
};

// ===== Design System Matrix =====
export const DesignSystemMatrix: Story = {
  render: () => (
    <div style={{ padding: '20px' }}>
      <h3 style={{ marginBottom: '20px' }}>States × Variants Matrix</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'auto repeat(3, 160px)', gap: '20px', alignItems: 'center' }}>
        <div />
        <strong>Checked</strong>
        <strong>Indeterminate</strong>
        <strong>Unchecked</strong>

        <strong>Default</strong>
        <Checkbox checked onChange={fn()} label="Checked" />
        <Checkbox indeterminate onChange={fn()} label="Intermediate" />
        <Checkbox onChange={fn()} label="Unchecked" />

        <strong>Hover</strong>
        <div>
          <Checkbox checked onChange={fn()} label="Checked" />
          <p style={{ fontSize: '10px', margin: '4px 0 0 0', color: '#666' }}>Hover to see</p>
        </div>
        <div>
          <Checkbox indeterminate onChange={fn()} label="Intermediate" />
          <p style={{ fontSize: '10px', margin: '4px 0 0 0', color: '#666' }}>Hover to see</p>
        </div>
        <div>
          <Checkbox onChange={fn()} label="Unchecked" />
          <p style={{ fontSize: '10px', margin: '4px 0 0 0', color: '#666' }}>Hover to see</p>
        </div>

        <strong>Focus</strong>
        <div>
          <Checkbox checked onChange={fn()} label="Checked" />
          <p style={{ fontSize: '10px', margin: '4px 0 0 0', color: '#666' }}>Tab to focus</p>
        </div>
        <div>
          <Checkbox indeterminate onChange={fn()} label="Intermediate" />
          <p style={{ fontSize: '10px', margin: '4px 0 0 0', color: '#666' }}>Tab to focus</p>
        </div>
        <div>
          <Checkbox onChange={fn()} label="Unchecked" />
          <p style={{ fontSize: '10px', margin: '4px 0 0 0', color: '#666' }}>Tab to focus</p>
        </div>

        <strong>Disabled</strong>
        <Checkbox checked disabled label="Checked" />
        <Checkbox indeterminate disabled label="Intermediate" />
        <Checkbox disabled label="Unchecked" />
      </div>
    </div>
  ),
};
