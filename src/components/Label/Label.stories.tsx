import type { Meta, StoryObj } from '@storybook/react';
import { Label } from './Label';

const meta = {
  title: 'Components/Label',
  component: Label,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'inline-radio',
      options: ['in-progress', 'paused', 'completed'],
      description: 'Label type/status',
      table: { 
        category: 'Appearance',
        defaultValue: { summary: 'in-progress' } 
      },
    },
    children: {
      control: 'text',
      description: 'Label text',
      table: { category: 'Content' },
    },
    className: {
      control: 'text',
      table: { category: 'Style' },
    },
  },
  args: {
    children: 'Article Lineup',
  },
} satisfies Meta<typeof Label>;

export default meta;
type Story = StoryObj<typeof meta>;

// ===== 🎮 Interactive Playground =====
export const Playground: Story = {
  args: {
    type: 'in-progress',
    children: 'Article Lineup',
  },
};

// ===== Quick Examples =====
export const InProgress: Story = {
  args: {
    type: 'in-progress',
    children: 'In Progress',
  },
};

export const Paused: Story = {
  args: {
    type: 'paused',
    children: 'Paused',
  },
};

export const Completed: Story = {
  args: {
    type: 'completed',
    children: 'Completed',
  },
};

// ===== Showcases =====
export const AllTypes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
      <Label {...args} type="in-progress">In Progress</Label>
      <Label {...args} type="paused">Paused</Label>
      <Label {...args} type="completed">Completed</Label>
    </div>
  ),
};

export const UsageExamples: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        <Label type="in-progress">Article Lineup</Label>
        <Label type="in-progress">Processing</Label>
        <Label type="in-progress">Uploading</Label>
      </div>
      
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        <Label type="paused">On Hold</Label>
        <Label type="paused">Review Pending</Label>
        <Label type="paused">Waiting</Label>
      </div>
      
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        <Label type="completed">Published</Label>
        <Label type="completed">Done</Label>
        <Label type="completed">Approved</Label>
      </div>
    </div>
  ),
};

// ===== Design System Matrix =====
export const DesignSystemMatrix: Story = {
  render: () => (
    <div style={{ padding: '20px' }}>
      <h3 style={{ marginBottom: '20px', fontSize: '16px', fontWeight: '600' }}>Label Types</h3>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '16px', alignItems: 'center' }}>
        <strong>In Progress</strong>
        <div style={{ display: 'flex', gap: '8px' }}>
          <Label type="in-progress">Processing</Label>
          <Label type="in-progress">Uploading</Label>
          <Label type="in-progress">In Review</Label>
        </div>

        <strong>Paused</strong>
        <div style={{ display: 'flex', gap: '8px' }}>
          <Label type="paused">On Hold</Label>
          <Label type="paused">Waiting</Label>
          <Label type="paused">Review Pending</Label>
        </div>

        <strong>Completed</strong>
        <div style={{ display: 'flex', gap: '8px' }}>
          <Label type="completed">Done</Label>
          <Label type="completed">Published</Label>
          <Label type="completed">Approved</Label>
        </div>
      </div>

      <h3 style={{ marginTop: '40px', marginBottom: '20px', fontSize: '16px', fontWeight: '600' }}>Color System</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
        <div style={{ textAlign: 'center' }}>
          <Label type="in-progress">In Progress</Label>
          <p style={{ fontSize: '11px', marginTop: '8px', color: '#666' }}>Blue theme</p>
        </div>
        <div style={{ textAlign: 'center' }}>
          <Label type="paused">Paused</Label>
          <p style={{ fontSize: '11px', marginTop: '8px', color: '#666' }}>Orange theme</p>
        </div>
        <div style={{ textAlign: 'center' }}>
          <Label type="completed">Completed</Label>
          <p style={{ fontSize: '11px', marginTop: '8px', color: '#666' }}>Green theme</p>
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Complete design system reference showing all label types and color themes',
      },
    },
  },
};
