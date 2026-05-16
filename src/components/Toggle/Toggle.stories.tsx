import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { Toggle } from './Toggle';

const meta = {
  title: 'Components/Toggle',
  component: Toggle,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    checked: { 
      control: 'boolean',
      description: 'On/off state',
    },
    disabled: { 
      control: 'boolean',
      description: 'Disabled state',
    },
  },
  args: {
    label: 'Toggle',
    checked: true,
    onChange: fn(),
  },
} satisfies Meta<typeof Toggle>;

export default meta;
type Story = StoryObj<typeof meta>;

// ===== Quick Examples =====
export const On: Story = {
  args: {
    checked: true,
    label: 'Enabled feature',
  },
};

export const Off: Story = {
  args: {
    checked: false,
    label: 'Disabled feature',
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
    const [darkMode, setDarkMode] = useState(false);
    const [notifications, setNotifications] = useState(true);
    const [autoSave, setAutoSave] = useState(true);
    const [bluetooth, setBluetooth] = useState(false);
    
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', minWidth: '250px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '14px' }}>Dark Mode</span>
          <Toggle 
            checked={darkMode} 
            onChange={(e) => setDarkMode(e.target.checked)} 
          />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '14px' }}>Notifications</span>
          <Toggle 
            checked={notifications} 
            onChange={(e) => setNotifications(e.target.checked)} 
          />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '14px' }}>Auto-save</span>
          <Toggle 
            checked={autoSave} 
            onChange={(e) => setAutoSave(e.target.checked)} 
          />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '14px' }}>Bluetooth</span>
          <Toggle 
            checked={bluetooth} 
            onChange={(e) => setBluetooth(e.target.checked)} 
          />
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
        <strong>On</strong>
        <strong>Off</strong>

        <strong>Default</strong>
        <Toggle checked onChange={fn()} label="On" />
        <Toggle onChange={fn()} label="Off" />

        <strong>Hover</strong>
        <div>
          <Toggle checked onChange={fn()} label="On" />
          <p style={{ fontSize: '10px', margin: '4px 0 0 0', color: '#666' }}>Hover to see</p>
        </div>
        <div>
          <Toggle onChange={fn()} label="Off" />
          <p style={{ fontSize: '10px', margin: '4px 0 0 0', color: '#666' }}>Hover to see</p>
        </div>

        <strong>Focus</strong>
        <div>
          <Toggle checked onChange={fn()} label="On" />
          <p style={{ fontSize: '10px', margin: '4px 0 0 0', color: '#666' }}>Tab to focus</p>
        </div>
        <div>
          <Toggle onChange={fn()} label="Off" />
          <p style={{ fontSize: '10px', margin: '4px 0 0 0', color: '#666' }}>Tab to focus</p>
        </div>

        <strong>Disabled</strong>
        <Toggle checked disabled label="On" />
        <Toggle disabled label="Off" />
      </div>
    </div>
  ),
};
