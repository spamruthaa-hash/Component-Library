import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { Input } from './Input';

// Icon component for demo
const UploadIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 11V3M8 3L5 6M8 3L11 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M2 11V12C2 12.5304 2.21071 13.0391 2.58579 13.4142C2.96086 13.7893 3.46957 14 4 14H12C12.5304 14 13.0391 13.7893 13.4142 13.4142C13.7893 13.0391 14 12.5304 14 12V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M11 11L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const meta = {
  title: 'Components/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'number', 'tel', 'url'],
      description: 'Input type',
      table: { 
        category: 'Appearance',
        defaultValue: { summary: 'text' } 
      },
    },
    size: {
      control: 'inline-radio',
      options: ['small', 'medium', 'large'],
      description: 'Input size',
      table: { 
        category: 'Appearance',
        defaultValue: { summary: 'medium' } 
      },
    },
    disabled: {
      control: 'boolean',
      description: 'Disabled state',
      table: { category: 'State' },
    },
    error: {
      control: 'boolean',
      description: 'Error state',
      table: { category: 'State' },
    },
    required: {
      control: 'boolean',
      description: 'Required field',
      table: { category: 'State' },
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text',
      table: { category: 'Content' },
    },
    label: {
      control: 'text',
      description: 'Label text',
      table: { category: 'Content' },
    },
    helperText: {
      control: 'text',
      description: 'Helper text',
      table: { category: 'Content' },
    },
    errorMessage: {
      control: 'text',
      description: 'Error message',
      table: { category: 'Content' },
    },
    leadingIcon: {
      control: false,
      description: 'Leading icon element',
      table: { category: 'Content' },
    },
    trailingIcon: {
      control: false,
      description: 'Trailing icon element',
      table: { category: 'Content' },
    },
  },
  args: {
    onChange: fn(),
    onBlur: fn(),
    onFocus: fn(),
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

// ===== 🎮 Interactive Playground =====
export const Playground: Story = {
  args: {
    label: 'Email',
    type: 'email',
    placeholder: 'name@example.com',
    size: 'medium',
  },
};

// ===== Quick Examples =====
export const Default: Story = {
  args: {
    label: 'Email',
    type: 'email',
    placeholder: 'name@example.com',
  },
};

export const WithIcons: Story = {
  args: {
    label: 'Search',
    placeholder: 'Search...',
    leadingIcon: <SearchIcon />,
    trailingIcon: <UploadIcon />,
  },
};

export const LeadingIconOnly: Story = {
  args: {
    label: 'Search',
    placeholder: 'Search...',
    leadingIcon: <SearchIcon />,
  },
};

export const TrailingIconOnly: Story = {
  args: {
    label: 'Upload File',
    placeholder: 'Choose file...',
    trailingIcon: <UploadIcon />,
  },
};

export const WithHelperText: Story = {
  args: {
    label: 'Username',
    placeholder: 'Enter username',
    helperText: 'Choose a unique username between 3-20 characters',
  },
};

export const Required: Story = {
  args: {
    label: 'Full Name',
    placeholder: 'John Doe',
    required: true,
    helperText: 'This field is required',
  },
};

export const WithError: Story = {
  args: {
    label: 'Email Address',
    type: 'email',
    value: 'invalid-email',
    error: true,
    errorMessage: 'Please enter a valid email address',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled Input',
    value: 'Cannot edit this',
    disabled: true,
  },
};

export const DisabledWithIcons: Story = {
  args: {
    label: 'Disabled with Icons',
    placeholder: 'Cannot edit',
    disabled: true,
    leadingIcon: <SearchIcon />,
    trailingIcon: <UploadIcon />,
  },
};

// ===== Showcases =====
export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '350px' }}>
      <Input size="small" label="Small" placeholder="Small input" leadingIcon={<SearchIcon />} />
      <Input size="medium" label="Medium" placeholder="Medium input (default)" leadingIcon={<SearchIcon />} />
      <Input size="large" label="Large" placeholder="Large input" leadingIcon={<SearchIcon />} />
    </div>
  ),
};

export const AllStates: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '350px' }}>
      <Input 
        label="Default State" 
        placeholder="Type here..."
        leadingIcon={<SearchIcon />}
        trailingIcon={<UploadIcon />}
      />
      <Input 
        label="With Value" 
        value="Filled input"
        leadingIcon={<SearchIcon />}
        trailingIcon={<UploadIcon />}
      />
      <Input 
        label="Focus State" 
        placeholder="Click to focus"
        leadingIcon={<SearchIcon />}
        trailingIcon={<UploadIcon />}
      />
      <Input 
        label="Error State" 
        value="invalid@" 
        error 
        errorMessage="This email is invalid"
        leadingIcon={<SearchIcon />}
        trailingIcon={<UploadIcon />}
      />
      <Input 
        label="Disabled State" 
        placeholder="Cannot edit" 
        disabled
        leadingIcon={<SearchIcon />}
        trailingIcon={<UploadIcon />}
      />
    </div>
  ),
};

export const InteractiveForm: Story = {
  render: () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [search, setSearch] = useState('');
    const [emailError, setEmailError] = useState(false);
    
    const validateEmail = (value: string) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      setEmailError(!emailRegex.test(value));
    };
    
    return (
      <form 
        style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '350px' }}
        onSubmit={(e) => {
          e.preventDefault();
          alert('Form submitted!');
        }}
      >
        <Input 
          label="Search" 
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          leadingIcon={<SearchIcon />}
        />
        
        <Input 
          label="Email Address" 
          type="email"
          placeholder="name@example.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            validateEmail(e.target.value);
          }}
          error={email.length > 0 && emailError}
          errorMessage="Please enter a valid email address"
          required 
        />
        
        <Input 
          label="Password" 
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          helperText="Must be at least 8 characters"
          required
        />
        
        <Input 
          label="Upload File" 
          placeholder="Choose file..."
          trailingIcon={<UploadIcon />}
        />
        
        <button 
          type="submit" 
          style={{ 
            padding: '10px', 
            backgroundColor: '#5539e6', 
            color: 'white', 
            border: 'none', 
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '600',
          }}
        >
          Submit
        </button>
      </form>
    );
  },
};

// ===== Design System Matrix =====
export const DesignSystemMatrix: Story = {
  render: () => (
    <div style={{ padding: '20px' }}>
      <h3 style={{ marginBottom: '20px', fontSize: '16px', fontWeight: '600' }}>States × Icon Variants</h3>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '360px' }}>
        <div>
          <strong style={{ fontSize: '14px' }}>Default (Placeholder)</strong>
          <div style={{ marginTop: '8px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <Input placeholder="Input" leadingIcon={<UploadIcon />} trailingIcon={<UploadIcon />} />
          </div>
        </div>

        <div>
          <strong style={{ fontSize: '14px' }}>With Text</strong>
          <div style={{ marginTop: '8px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <Input value="Input" leadingIcon={<UploadIcon />} trailingIcon={<UploadIcon />} />
          </div>
        </div>

        <div>
          <strong style={{ fontSize: '14px' }}>Focus</strong>
          <div style={{ marginTop: '8px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <Input placeholder="Click to see focus" leadingIcon={<UploadIcon />} trailingIcon={<UploadIcon />} />
            <p style={{ fontSize: '11px', color: '#666', margin: 0 }}>Click inside to see focus state</p>
          </div>
        </div>

        <div>
          <strong style={{ fontSize: '14px' }}>Disabled (Placeholder)</strong>
          <div style={{ marginTop: '8px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <Input placeholder="Input" disabled leadingIcon={<UploadIcon />} trailingIcon={<UploadIcon />} />
          </div>
        </div>

        <div>
          <strong style={{ fontSize: '14px' }}>Disabled (With Text)</strong>
          <div style={{ marginTop: '8px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <Input value="Input" disabled leadingIcon={<UploadIcon />} trailingIcon={<UploadIcon />} />
          </div>
        </div>
      </div>

      <h3 style={{ marginTop: '40px', marginBottom: '20px', fontSize: '16px', fontWeight: '600' }}>Design Specifications</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '12px', fontSize: '14px' }}>
        <strong>Height:</strong>
        <span>28px (medium), 24px (small), 36px (large)</span>
        
        <strong>Width:</strong>
        <span>Min 120px, Max 400px, Flexible</span>
        
        <strong>Padding:</strong>
        <span>8px horizontal</span>
        
        <strong>Gap:</strong>
        <span>8px between icon and input</span>
        
        <strong>Border:</strong>
        <span>1px solid Neutral-30 (default)</span>
        
        <strong>Border (Hover):</strong>
        <span>Neutral-60</span>
        
        <strong>Border (Focus):</strong>
        <span>Black with 1px outline</span>
        
        <strong>Border Radius:</strong>
        <span>4px</span>
        
        <strong>Font:</strong>
        <span>Source Sans Pro Regular, 16px</span>
        
        <strong>Letter Spacing:</strong>
        <span>-0.5px</span>
        
        <strong>Icon Size:</strong>
        <span>16px × 16px</span>
        
        <strong>Placeholder Color:</strong>
        <span>Neutral-100</span>
        
        <strong>Text Color:</strong>
        <span>Neutral-120</span>
        
        <strong>Disabled Background:</strong>
        <span>Neutral-10</span>
      </div>
    </div>
  ),
};
