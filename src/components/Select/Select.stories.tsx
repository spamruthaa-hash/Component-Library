import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { Select } from './Select';

const meta = {
  title: 'Components/Select',
  component: Select,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    selected: { 
      control: 'boolean',
      description: 'Selected state',
    },
    disabled: { 
      control: 'boolean',
      description: 'Disabled state',
    },
  },
  args: {
    selected: true,
    onClick: fn(),
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

// ===== Quick Examples =====
export const Selected: Story = {
  args: {
    selected: true,
    ariaLabel: 'Selected',
  },
};

export const Unselected: Story = {
  args: {
    selected: false,
    ariaLabel: 'Unselected',
  },
};

export const Disabled: Story = {
  args: {
    selected: true,
    disabled: true,
    ariaLabel: 'Disabled',
  },
};

// ===== 🎮 Interactive Playground =====
export const Playground: Story = {
  render: () => {
    const [items, setItems] = useState({
      item1: false,
      item2: true,
      item3: false,
      item4: true,
    });
    
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {Object.entries(items).map(([key, value]) => (
          <div key={key} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Select 
              selected={value} 
              onClick={() => setItems(prev => ({ ...prev, [key]: !prev[key as keyof typeof prev] }))}
              ariaLabel={value ? 'Selected' : 'Not selected'}
            />
            <span style={{ fontSize: '14px' }}>
              {key === 'item1' && 'Task item 1'}
              {key === 'item2' && 'Task item 2'}
              {key === 'item3' && 'Task item 3'}
              {key === 'item4' && 'Task item 4'}
            </span>
          </div>
        ))}
      </div>
    );
  },
};

// ===== Design System Matrix =====
export const DesignSystemMatrix: Story = {
  render: () => (
    <div style={{ padding: '20px' }}>
      <h3 style={{ marginBottom: '20px' }}>States Matrix</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'auto repeat(2, 120px)', gap: '20px', alignItems: 'center' }}>
        <div />
        <strong>Selected</strong>
        <strong>Unselected</strong>

        <strong>Default</strong>
        <Select selected onClick={fn()} ariaLabel="Selected" />
        <Select selected={false} onClick={fn()} ariaLabel="Unselected" />

        <strong>Hover</strong>
        <div>
          <Select selected onClick={fn()} ariaLabel="Selected" />
          <p style={{ fontSize: '10px', margin: '4px 0 0 0', color: '#666' }}>Hover to see</p>
        </div>
        <div>
          <Select selected={false} onClick={fn()} ariaLabel="Unselected" />
          <p style={{ fontSize: '10px', margin: '4px 0 0 0', color: '#666' }}>Hover to see</p>
        </div>

        <strong>Focus</strong>
        <div>
          <Select selected onClick={fn()} ariaLabel="Selected" />
          <p style={{ fontSize: '10px', margin: '4px 0 0 0', color: '#666' }}>Tab to focus</p>
        </div>
        <div>
          <Select selected={false} onClick={fn()} ariaLabel="Unselected" />
          <p style={{ fontSize: '10px', margin: '4px 0 0 0', color: '#666' }}>Tab to focus</p>
        </div>

        <strong>Disabled</strong>
        <Select selected disabled ariaLabel="Selected disabled" />
        <Select selected={false} disabled ariaLabel="Unselected disabled" />
      </div>
    </div>
  ),
};
