import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { Icon } from './Icon';

// Sample icon components for demonstration
const UploadIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M12 16V4M12 4L7 9M12 4L17 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M3 16V19C3 20.1046 3.89543 21 5 21H19C20.1046 21 21 20.1046 21 19V16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const SettingsIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
  </svg>
);

const HeartIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M20.84 4.61C20.3292 4.099 19.7228 3.69364 19.0554 3.41708C18.3879 3.14052 17.6725 2.99817 16.95 2.99817C16.2275 2.99817 15.5121 3.14052 14.8446 3.41708C14.1772 3.69364 13.5708 4.099 13.06 4.61L12 5.67L10.94 4.61C9.9083 3.57831 8.50903 2.99871 7.05 2.99871C5.59096 2.99871 4.19169 3.57831 3.16 4.61C2.1283 5.64169 1.54871 7.04097 1.54871 8.5C1.54871 9.95903 2.1283 11.3583 3.16 12.39L4.22 13.45L12 21.23L19.78 13.45L20.84 12.39C21.351 11.8792 21.7563 11.2728 22.0329 10.6053C22.3095 9.93789 22.4518 9.22248 22.4518 8.5C22.4518 7.77752 22.3095 7.06211 22.0329 6.39464C21.7563 5.72718 21.351 5.12075 20.84 4.61Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const TrashIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M3 6H5H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8 6V4C8 3.46957 8.21071 2.96086 8.58579 2.58579C8.96086 2.21071 9.46957 2 10 2H14C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V6M19 6V20C19 20.5304 18.7893 21.0391 18.4142 21.4142C18.0391 21.7893 17.5304 22 17 22H7C6.46957 22 5.96086 21.7893 5.58579 21.4142C5.21071 21.0391 5 20.5304 5 20V6H19Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const meta = {
  title: 'Components/Utility Icon',
  component: Icon,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['S', 'M'],
      description: 'Icon container size',
      table: { defaultValue: { summary: 'M' } },
    },
    disabled: {
      control: 'boolean',
      description: 'Disabled state',
    },
  },
  args: {
    children: <UploadIcon size={20} />,
    onClick: fn(),
  },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

// ===== 🎮 Interactive Playground =====
export const Playground: Story = {
  args: {
    size: 'M',
    disabled: false,
    ariaLabel: 'Upload',
  },
};

// ===== Quick Examples =====
export const Default: Story = {
  args: {
    size: 'M',
    children: <UploadIcon size={20} />,
    ariaLabel: 'Upload',
  },
};

export const Small: Story = {
  args: {
    size: 'S',
    children: <UploadIcon size={16} />,
    ariaLabel: 'Upload',
  },
};

export const Medium: Story = {
  args: {
    size: 'M',
    children: <UploadIcon size={20} />,
    ariaLabel: 'Upload',
  },
};

export const Disabled: Story = {
  args: {
    size: 'M',
    disabled: true,
    children: <UploadIcon size={20} />,
    ariaLabel: 'Upload (disabled)',
  },
};

// ===== Interactive Showcases =====
export const DifferentIcons: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
      <Icon {...args} ariaLabel="Upload">
        <UploadIcon size={20} />
      </Icon>
      <Icon {...args} ariaLabel="Settings">
        <SettingsIcon size={20} />
      </Icon>
      <Icon {...args} ariaLabel="Like">
        <HeartIcon size={20} />
      </Icon>
      <Icon {...args} ariaLabel="Delete">
        <TrashIcon size={20} />
      </Icon>
    </div>
  ),
  args: {
    size: 'M',
    onClick: fn(),
  },
};

export const AllSizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <Icon {...args} size="S" ariaLabel="Upload">
          <UploadIcon size={16} />
        </Icon>
        <p style={{ fontSize: '12px', marginTop: '8px' }}>Small (24×24px)</p>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Icon {...args} size="M" ariaLabel="Upload">
          <UploadIcon size={20} />
        </Icon>
        <p style={{ fontSize: '12px', marginTop: '8px' }}>Medium (28×28px)</p>
      </div>
    </div>
  ),
  args: {
    onClick: fn(),
  },
};

export const IconToolbar: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: '4px', padding: '8px', backgroundColor: '#fff', border: '1px solid #e0e0e0', borderRadius: '4px' }}>
      <Icon {...args} ariaLabel="Upload">
        <UploadIcon size={20} />
      </Icon>
      <Icon {...args} ariaLabel="Settings">
        <SettingsIcon size={20} />
      </Icon>
      <Icon {...args} ariaLabel="Like">
        <HeartIcon size={20} />
      </Icon>
      <div style={{ width: '1px', height: '28px', backgroundColor: '#e0e0e0', margin: '0 4px' }} />
      <Icon {...args} ariaLabel="Delete">
        <TrashIcon size={20} />
      </Icon>
    </div>
  ),
  args: {
    size: 'M',
    onClick: fn(),
  },
};

// ===== Design System Matrix =====
export const DesignSystemMatrix: Story = {
  render: () => (
    <div style={{ padding: '20px' }}>
      <h3 style={{ marginBottom: '20px' }}>States × Sizes Matrix</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'auto repeat(2, 120px)', gap: '16px', alignItems: 'center' }}>
        {/* Header */}
        <div />
        <strong style={{ textAlign: 'center' }}>Small</strong>
        <strong style={{ textAlign: 'center' }}>Medium</strong>

        {/* Default */}
        <strong>Default</strong>
        <Icon size="S" onClick={fn()} ariaLabel="Upload">
          <UploadIcon size={16} />
        </Icon>
        <Icon size="M" onClick={fn()} ariaLabel="Upload">
          <UploadIcon size={20} />
        </Icon>

        {/* Hover */}
        <strong>Hover</strong>
        <div>
          <Icon size="S" onClick={fn()} ariaLabel="Upload">
            <UploadIcon size={16} />
          </Icon>
          <p style={{ fontSize: '10px', margin: '4px 0 0 0', color: '#666' }}>Hover to see</p>
        </div>
        <div>
          <Icon size="M" onClick={fn()} ariaLabel="Upload">
            <UploadIcon size={20} />
          </Icon>
          <p style={{ fontSize: '10px', margin: '4px 0 0 0', color: '#666' }}>Hover to see</p>
        </div>

        {/* Focus */}
        <strong>Focus</strong>
        <div>
          <Icon size="S" onClick={fn()} ariaLabel="Upload">
            <UploadIcon size={16} />
          </Icon>
          <p style={{ fontSize: '10px', margin: '4px 0 0 0', color: '#666' }}>Tab to focus</p>
        </div>
        <div>
          <Icon size="M" onClick={fn()} ariaLabel="Upload">
            <UploadIcon size={20} />
          </Icon>
          <p style={{ fontSize: '10px', margin: '4px 0 0 0', color: '#666' }}>Tab to focus</p>
        </div>

        {/* Click */}
        <strong>Click/Active</strong>
        <div>
          <Icon size="S" onClick={fn()} ariaLabel="Upload">
            <UploadIcon size={16} />
          </Icon>
          <p style={{ fontSize: '10px', margin: '4px 0 0 0', color: '#666' }}>Click to see</p>
        </div>
        <div>
          <Icon size="M" onClick={fn()} ariaLabel="Upload">
            <UploadIcon size={20} />
          </Icon>
          <p style={{ fontSize: '10px', margin: '4px 0 0 0', color: '#666' }}>Click to see</p>
        </div>

        {/* Disabled */}
        <strong>Disabled</strong>
        <Icon size="S" disabled ariaLabel="Upload (disabled)">
          <UploadIcon size={16} />
        </Icon>
        <Icon size="M" disabled ariaLabel="Upload (disabled)">
          <UploadIcon size={20} />
        </Icon>
      </div>
    </div>
  ),
};
