import type { Meta, StoryObj } from '@storybook/react';
import { Tooltip } from './Tooltip';

// Icon component for demo
const RedoIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M21 7V11H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M3 17C3 14.8783 3.84285 12.8434 5.34315 11.3431C6.84344 9.84285 8.87827 9 11 9H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const meta = {
  title: 'Components/Tooltip',
  component: Tooltip,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    direction: {
      control: 'inline-radio',
      options: ['top', 'bottom', 'left', 'right'],
      description: 'Direction of the tooltip arrow',
      table: { 
        category: 'Appearance',
        defaultValue: { summary: 'top' } 
      },
    },
    content: {
      control: 'text',
      description: 'Tooltip content text',
      table: { category: 'Content' },
    },
    children: {
      control: false,
      description: 'Trigger element (button, icon, etc.)',
      table: { category: 'Content' },
    },
    className: {
      control: 'text',
      table: { category: 'Style' },
    },
  },
  args: {
    content: 'Redo',
  },
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

// ===== 🎮 Interactive Playground =====
export const Playground: Story = {
  args: {
    direction: 'top',
    content: 'Redo',
    children: (
      <button style={{ 
        padding: '8px', 
        backgroundColor: '#5539e6', 
        color: 'white', 
        border: 'none', 
        borderRadius: '4px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <RedoIcon />
      </button>
    ),
  },
};

// ===== Quick Examples =====
export const Top: Story = {
  args: {
    direction: 'top',
    content: 'Tooltip on top',
    children: (
      <button style={{ padding: '8px 16px', cursor: 'pointer' }}>
        Hover me
      </button>
    ),
  },
};

export const Bottom: Story = {
  args: {
    direction: 'bottom',
    content: 'Tooltip on bottom',
    children: (
      <button style={{ padding: '8px 16px', cursor: 'pointer' }}>
        Hover me
      </button>
    ),
  },
};

export const Left: Story = {
  args: {
    direction: 'left',
    content: 'Tooltip on left',
    children: (
      <button style={{ padding: '8px 16px', cursor: 'pointer' }}>
        Hover me
      </button>
    ),
  },
};

export const Right: Story = {
  args: {
    direction: 'right',
    content: 'Tooltip on right',
    children: (
      <button style={{ padding: '8px 16px', cursor: 'pointer' }}>
        Hover me
      </button>
    ),
  },
};

// ===== Showcases =====
export const AllDirections: Story = {
  args: {
    children: <button>Hover</button>,
    content: 'Tooltip',
  },
  render: () => (
    <div style={{ display: 'flex', gap: '60px', flexWrap: 'wrap', alignItems: 'center', padding: '40px' }}>
      <div style={{ textAlign: 'center' }}>
        <Tooltip direction="top" content="Top tooltip">
          <button style={{ padding: '8px 16px', cursor: 'pointer' }}>Top</button>
        </Tooltip>
        <p style={{ fontSize: '11px', marginTop: '12px', color: '#666' }}>Hover to see</p>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Tooltip direction="bottom" content="Bottom tooltip">
          <button style={{ padding: '8px 16px', cursor: 'pointer' }}>Bottom</button>
        </Tooltip>
        <p style={{ fontSize: '11px', marginTop: '12px', color: '#666' }}>Hover to see</p>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Tooltip direction="left" content="Left tooltip">
          <button style={{ padding: '8px 16px', cursor: 'pointer' }}>Left</button>
        </Tooltip>
        <p style={{ fontSize: '11px', marginTop: '12px', color: '#666' }}>Hover to see</p>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Tooltip direction="right" content="Right tooltip">
          <button style={{ padding: '8px 16px', cursor: 'pointer' }}>Right</button>
        </Tooltip>
        <p style={{ fontSize: '11px', marginTop: '12px', color: '#666' }}>Hover to see</p>
      </div>
    </div>
  ),
};

export const UsageExamples: Story = {
  args: {
    children: <button>Hover</button>,
    content: 'Tooltip',
  },
  render: () => {
    const iconButtonStyle = {
      padding: '8px',
      backgroundColor: '#5539e6',
      color: 'white',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    };

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '40px', padding: '20px' }}>
        <div>
          <h4 style={{ marginBottom: '16px', fontSize: '14px', fontWeight: '600' }}>Icon Buttons with Tooltips</h4>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <Tooltip direction="top" content="Redo">
              <button style={iconButtonStyle}><RedoIcon /></button>
            </Tooltip>
            <Tooltip direction="top" content="Undo">
              <button style={iconButtonStyle}><RedoIcon /></button>
            </Tooltip>
            <Tooltip direction="top" content="Save">
              <button style={iconButtonStyle}><RedoIcon /></button>
            </Tooltip>
            <Tooltip direction="top" content="Copy">
              <button style={iconButtonStyle}><RedoIcon /></button>
            </Tooltip>
          </div>
        </div>

        <div>
          <h4 style={{ marginBottom: '16px', fontSize: '14px', fontWeight: '600' }}>Text Buttons</h4>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <Tooltip direction="bottom" content="Edit this item">
              <button style={{ padding: '8px 16px', cursor: 'pointer' }}>Edit</button>
            </Tooltip>
            <Tooltip direction="bottom" content="Delete permanently">
              <button style={{ padding: '8px 16px', cursor: 'pointer', backgroundColor: '#d10b00', color: 'white', border: 'none', borderRadius: '4px' }}>Delete</button>
            </Tooltip>
            <Tooltip direction="bottom" content="Share with others">
              <button style={{ padding: '8px 16px', cursor: 'pointer' }}>Share</button>
            </Tooltip>
          </div>
        </div>

        <div>
          <h4 style={{ marginBottom: '16px', fontSize: '14px', fontWeight: '600' }}>Longer Tooltip Text</h4>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <Tooltip direction="top" content="Add to your favorites list">
              <button style={iconButtonStyle}>⭐</button>
            </Tooltip>
            <Tooltip direction="top" content="Download file to your computer">
              <button style={iconButtonStyle}>⬇️</button>
            </Tooltip>
            <Tooltip direction="top" content="Mark all messages as read">
              <button style={iconButtonStyle}>✓</button>
            </Tooltip>
          </div>
        </div>

        <div>
          <h4 style={{ marginBottom: '16px', fontSize: '14px', fontWeight: '600' }}>Hover over text</h4>
          <p style={{ fontSize: '14px', lineHeight: '1.6' }}>
            You can also use tooltips on{' '}
            <Tooltip direction="top" content="This is a tooltip!">
              <span style={{ textDecoration: 'underline', cursor: 'help', color: '#5539e6' }}>
                inline text
              </span>
            </Tooltip>
            {' '}to provide additional context.
          </p>
        </div>
      </div>
    );
  },
};

// ===== Design System Matrix =====
export const DesignSystemMatrix: Story = {
  args: {
    children: <button>Hover</button>,
    content: 'Tooltip',
  },
  render: () => (
    <div style={{ padding: '40px', display: 'flex', flexDirection: 'column', gap: '60px' }}>
      <div style={{ textAlign: 'center' }}>
        <h3 style={{ marginBottom: '40px', fontSize: '16px', fontWeight: '600' }}>All Directions (Hover to see tooltips)</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '60px', justifyItems: 'center' }}>
          <div>
            <Tooltip direction="top" content="Redo">
              <button style={{ padding: '8px 16px', cursor: 'pointer' }}>Top</button>
            </Tooltip>
            <p style={{ fontSize: '12px', marginTop: '12px', color: '#666' }}>Appears above</p>
          </div>
          <div>
            <Tooltip direction="bottom" content="Redo">
              <button style={{ padding: '8px 16px', cursor: 'pointer' }}>Bottom</button>
            </Tooltip>
            <p style={{ fontSize: '12px', marginTop: '12px', color: '#666' }}>Appears below</p>
          </div>
          <div>
            <Tooltip direction="left" content="Redo">
              <button style={{ padding: '8px 16px', cursor: 'pointer' }}>Left</button>
            </Tooltip>
            <p style={{ fontSize: '12px', marginTop: '12px', color: '#666' }}>Appears on left</p>
          </div>
          <div>
            <Tooltip direction="right" content="Redo">
              <button style={{ padding: '8px 16px', cursor: 'pointer' }}>Right</button>
            </Tooltip>
            <p style={{ fontSize: '12px', marginTop: '12px', color: '#666' }}>Appears on right</p>
          </div>
        </div>
      </div>

      <div>
        <h3 style={{ marginBottom: '20px', fontSize: '16px', fontWeight: '600' }}>Design Specifications</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '12px', fontSize: '14px' }}>
          <strong>Trigger:</strong>
          <span>Hover or Focus on element</span>
          
          <strong>Background:</strong>
          <span>Neutral-120 (rgb(53, 66, 77))</span>
          
          <strong>Text Color:</strong>
          <span>White</span>
          
          <strong>Font:</strong>
          <span>Source Sans Pro Regular, 14px</span>
          
          <strong>Line Height:</strong>
          <span>20px</span>
          
          <strong>Padding:</strong>
          <span>2px vertical, 4px horizontal</span>
          
          <strong>Border Radius:</strong>
          <span>2px</span>
          
          <strong>Arrow Size:</strong>
          <span>16px × 5px (horizontal) or 5px × 16px (vertical)</span>
          
          <strong>Positioning:</strong>
          <span>4px offset from trigger element</span>
          
          <strong>Animation:</strong>
          <span>0.2s fade-in transition</span>
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Complete design system reference showing all tooltip directions and specifications. Hover over buttons to see tooltips appear.',
      },
    },
  },
};
