import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { Dropdown, DropdownOption } from './Dropdown';

// Sample options for demos
const sampleOptions: DropdownOption[] = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
  { value: 'option4', label: 'Option 4' },
  { value: 'option5', label: 'Option 5' },
];

const countriesOptions: DropdownOption[] = [
  { value: 'us', label: 'United States' },
  { value: 'uk', label: 'United Kingdom' },
  { value: 'ca', label: 'Canada' },
  { value: 'au', label: 'Australia' },
  { value: 'de', label: 'Germany' },
  { value: 'fr', label: 'France' },
  { value: 'jp', label: 'Japan' },
  { value: 'in', label: 'India' },
];

const fruitOptions: DropdownOption[] = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'orange', label: 'Orange' },
  { value: 'grape', label: 'Grape' },
  { value: 'mango', label: 'Mango', disabled: true },
  { value: 'strawberry', label: 'Strawberry' },
];

const meta = {
  title: 'Components/Dropdown',
  component: Dropdown,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    options: {
      control: false,
      description: 'Array of dropdown options',
      table: { category: 'Content' },
    },
    value: {
      control: 'text',
      description: 'Currently selected value',
      table: { category: 'State' },
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text when no value selected',
      table: { 
        category: 'Content',
        defaultValue: { summary: 'Select...' } 
      },
    },
    label: {
      control: 'text',
      description: 'Label text',
      table: { category: 'Content' },
    },
    helperText: {
      control: 'text',
      description: 'Helper text below the dropdown',
      table: { category: 'Content' },
    },
    errorMessage: {
      control: 'text',
      description: 'Error message',
      table: { category: 'Content' },
    },
    error: {
      control: 'boolean',
      description: 'Error state',
      table: { category: 'State' },
    },
    disabled: {
      control: 'boolean',
      description: 'Disabled state',
      table: { category: 'State' },
    },
    required: {
      control: 'boolean',
      description: 'Required field',
      table: { category: 'State' },
    },
    searchable: {
      control: 'boolean',
      description: 'Enable search/filter functionality',
      table: { 
        category: 'Features',
        defaultValue: { summary: 'false' } 
      },
    },
    onChange: {
      control: false,
      description: 'Change handler',
      table: { category: 'Events' },
    },
    onBlur: {
      control: false,
      table: { category: 'Events' },
    },
    onFocus: {
      control: false,
      table: { category: 'Events' },
    },
  },
  args: {
    onChange: fn(),
    onBlur: fn(),
    onFocus: fn(),
  },
} satisfies Meta<typeof Dropdown>;

export default meta;
type Story = StoryObj<typeof meta>;

// ===== 🎮 Interactive Playground =====
export const Playground: Story = {
  args: {
    label: 'Select Country',
    placeholder: 'Choose a country',
    options: countriesOptions,
  },
  render: (args) => {
    const [value, setValue] = useState<string>('');
    return (
      <div style={{ width: '360px' }}>
        <Dropdown {...args} value={value} onChange={setValue} />
      </div>
    );
  },
};

// ===== Quick Examples =====
export const Default: Story = {
  args: {
    label: 'Select Option',
    placeholder: 'Choose an option',
    options: sampleOptions,
  },
  render: (args) => {
    const [value, setValue] = useState<string>('');
    return (
      <div style={{ width: '360px' }}>
        <Dropdown {...args} value={value} onChange={setValue} />
      </div>
    );
  },
};

export const WithValue: Story = {
  args: {
    label: 'Favorite Fruit',
    options: fruitOptions,
  },
  render: (args) => {
    const [value, setValue] = useState<string>('apple');
    return (
      <div style={{ width: '360px' }}>
        <Dropdown {...args} value={value} onChange={setValue} />
      </div>
    );
  },
};

export const WithHelperText: Story = {
  args: {
    label: 'Country',
    placeholder: 'Select your country',
    options: countriesOptions,
    helperText: 'We ship to these countries',
  },
  render: (args) => {
    const [value, setValue] = useState<string>('');
    return (
      <div style={{ width: '360px' }}>
        <Dropdown {...args} value={value} onChange={setValue} />
      </div>
    );
  },
};

export const Required: Story = {
  args: {
    label: 'Payment Method',
    placeholder: 'Select payment method',
    options: [
      { value: 'card', label: 'Credit Card' },
      { value: 'paypal', label: 'PayPal' },
      { value: 'bank', label: 'Bank Transfer' },
    ],
    required: true,
    helperText: 'This field is required',
  },
  render: (args) => {
    const [value, setValue] = useState<string>('');
    return (
      <div style={{ width: '360px' }}>
        <Dropdown {...args} value={value} onChange={setValue} />
      </div>
    );
  },
};

export const WithError: Story = {
  args: {
    label: 'Country',
    options: countriesOptions,
    error: true,
    errorMessage: 'Please select a country',
  },
  render: (args) => {
    const [value, setValue] = useState<string>('');
    return (
      <div style={{ width: '360px' }}>
        <Dropdown {...args} value={value} onChange={setValue} />
      </div>
    );
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled Dropdown',
    placeholder: 'Cannot select',
    options: sampleOptions,
    disabled: true,
  },
  render: (args) => {
    const [value, setValue] = useState<string>('');
    return (
      <div style={{ width: '360px' }}>
        <Dropdown {...args} value={value} onChange={setValue} />
      </div>
    );
  },
};

export const DisabledWithValue: Story = {
  args: {
    label: 'Disabled with Value',
    options: sampleOptions,
    disabled: true,
  },
  render: (args) => {
    const [value] = useState<string>('option2');
    return (
      <div style={{ width: '360px' }}>
        <Dropdown {...args} value={value} onChange={() => {}} />
      </div>
    );
  },
};

export const WithDisabledOptions: Story = {
  args: {
    label: 'Select Fruit',
    placeholder: 'Choose a fruit',
    options: fruitOptions,
    helperText: 'Some options are unavailable',
  },
  render: (args) => {
    const [value, setValue] = useState<string>('');
    return (
      <div style={{ width: '360px' }}>
        <Dropdown {...args} value={value} onChange={setValue} />
      </div>
    );
  },
};

export const LongList: Story = {
  args: {
    label: 'Select Number',
    placeholder: 'Choose a number',
    options: Array.from({ length: 20 }, (_, i) => ({
      value: `${i + 1}`,
      label: `Option ${i + 1}`,
    })),
    helperText: 'List with many options',
  },
  render: (args) => {
    const [value, setValue] = useState<string>('');
    return (
      <div style={{ width: '360px' }}>
        <Dropdown {...args} value={value} onChange={setValue} />
      </div>
    );
  },
};

// ===== Searchable Variants =====
export const Searchable: Story = {
  args: {
    label: 'Search Country',
    placeholder: 'Type to search...',
    options: countriesOptions,
    searchable: true,
    helperText: 'Type to filter options',
  },
  render: (args) => {
    const [value, setValue] = useState<string>('');
    return (
      <div style={{ width: '360px' }}>
        <Dropdown {...args} value={value} onChange={setValue} />
      </div>
    );
  },
};

export const SearchableWithValue: Story = {
  args: {
    label: 'Search Fruit',
    placeholder: 'Type to search...',
    options: fruitOptions,
    searchable: true,
  },
  render: (args) => {
    const [value, setValue] = useState<string>('apple');
    return (
      <div style={{ width: '360px' }}>
        <Dropdown {...args} value={value} onChange={setValue} />
      </div>
    );
  },
};

export const SearchableLongList: Story = {
  args: {
    label: 'Search from 50 Items',
    placeholder: 'Type to search...',
    options: Array.from({ length: 50 }, (_, i) => ({
      value: `item-${i + 1}`,
      label: `Item ${i + 1}`,
    })),
    searchable: true,
    helperText: 'Try typing a number to filter',
  },
  render: (args) => {
    const [value, setValue] = useState<string>('');
    return (
      <div style={{ width: '360px' }}>
        <Dropdown {...args} value={value} onChange={setValue} />
      </div>
    );
  },
};

// ===== Showcases =====
export const AllStates: Story = {
  args: { options: sampleOptions },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '360px' }}>
      {(() => {
        const [value1, setValue1] = useState<string>('');
        const [value2, setValue2] = useState<string>('option2');
        const [value3, setValue3] = useState<string>('');
        const [value4, setValue4] = useState<string>('');
        
        return (
          <>
            <Dropdown 
              label="Default State (Closed)"
              placeholder="Click to open"
              options={sampleOptions}
              value={value1}
              onChange={setValue1}
            />
            
            <Dropdown 
              label="With Selected Value"
              options={sampleOptions}
              value={value2}
              onChange={setValue2}
            />
            
            <Dropdown 
              label="Error State"
              placeholder="Select option"
              options={sampleOptions}
              value={value3}
              onChange={setValue3}
              error
              errorMessage="This field is required"
            />
            
            <Dropdown 
              label="Disabled State"
              placeholder="Cannot select"
              options={sampleOptions}
              value={value4}
              onChange={setValue4}
              disabled
            />
            
            <Dropdown 
              label="Disabled with Value"
              options={sampleOptions}
              value="option3"
              onChange={() => {}}
              disabled
            />
          </>
        );
      })()}
    </div>
  ),
};

export const SearchableComparison: Story = {
  args: { options: countriesOptions },
  render: () => {
    const [value1, setValue1] = useState<string>('');
    const [value2, setValue2] = useState<string>('');
    
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '360px' }}>
        <Dropdown 
          label="Standard Dropdown"
          placeholder="Select country"
          options={countriesOptions}
          value={value1}
          onChange={setValue1}
          helperText="Click to open"
        />
        
        <Dropdown 
          label="Searchable Dropdown"
          placeholder="Type to search..."
          options={countriesOptions}
          value={value2}
          onChange={setValue2}
          searchable
          helperText="Type to filter options"
        />
      </div>
    );
  },
};

export const InteractiveForm: Story = {
  args: { options: sampleOptions },
  render: () => {
    const [country, setCountry] = useState('');
    const [fruit, setFruit] = useState('');
    const [payment, setPayment] = useState('');
    const [errors, setErrors] = useState<{ [key: string]: boolean }>({});
    
    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      const newErrors: { [key: string]: boolean } = {};
      
      if (!country) newErrors.country = true;
      if (!fruit) newErrors.fruit = true;
      if (!payment) newErrors.payment = true;
      
      setErrors(newErrors);
      
      if (Object.keys(newErrors).length === 0) {
        alert(`Form submitted!\nCountry: ${country}\nFruit: ${fruit}\nPayment: ${payment}`);
      }
    };
    
    return (
      <form 
        style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '360px' }}
        onSubmit={handleSubmit}
      >
        <Dropdown 
          label="Country"
          placeholder="Select your country"
          options={countriesOptions}
          value={country}
          onChange={(val) => {
            setCountry(val);
            setErrors({ ...errors, country: false });
          }}
          error={errors.country}
          errorMessage="Please select a country"
          required
        />
        
        <Dropdown 
          label="Favorite Fruit"
          placeholder="Choose a fruit"
          options={fruitOptions}
          value={fruit}
          onChange={(val) => {
            setFruit(val);
            setErrors({ ...errors, fruit: false });
          }}
          error={errors.fruit}
          errorMessage="Please select a fruit"
          helperText="Some options may be unavailable"
          required
        />
        
        <Dropdown 
          label="Payment Method"
          placeholder="Select payment"
          options={[
            { value: 'card', label: 'Credit Card' },
            { value: 'paypal', label: 'PayPal' },
            { value: 'bank', label: 'Bank Transfer' },
          ]}
          value={payment}
          onChange={(val) => {
            setPayment(val);
            setErrors({ ...errors, payment: false });
          }}
          error={errors.payment}
          errorMessage="Please select a payment method"
          required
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
  args: { options: sampleOptions },
  render: () => {
    const [value1, setValue1] = useState<string>('');
    const [value2, setValue2] = useState<string>('option2');
    const [value3, setValue3] = useState<string>('');
    
    return (
      <div style={{ padding: '20px' }}>
        <h3 style={{ marginBottom: '20px', fontSize: '16px', fontWeight: '600' }}>Dropdown States</h3>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '360px' }}>
          <div>
            <strong style={{ fontSize: '14px' }}>Default (Placeholder)</strong>
            <div style={{ marginTop: '8px' }}>
              <Dropdown placeholder="Input" options={sampleOptions} value={value1} onChange={setValue1} />
            </div>
          </div>

          <div>
            <strong style={{ fontSize: '14px' }}>With Selected Value</strong>
            <div style={{ marginTop: '8px' }}>
              <Dropdown options={sampleOptions} value={value2} onChange={setValue2} />
            </div>
          </div>

          <div>
            <strong style={{ fontSize: '14px' }}>Focus / Click (Interactive)</strong>
            <div style={{ marginTop: '8px' }}>
              <Dropdown placeholder="Click to open" options={sampleOptions} value={value3} onChange={setValue3} />
              <p style={{ fontSize: '11px', color: '#666', marginTop: '4px' }}>Click to see open state with caret up</p>
            </div>
          </div>

          <div>
            <strong style={{ fontSize: '14px' }}>Disabled (Placeholder)</strong>
            <div style={{ marginTop: '8px' }}>
              <Dropdown placeholder="Input" options={sampleOptions} value="" onChange={() => {}} disabled />
            </div>
          </div>

          <div>
            <strong style={{ fontSize: '14px' }}>Disabled (With Value)</strong>
            <div style={{ marginTop: '8px' }}>
              <Dropdown options={sampleOptions} value="option2" onChange={() => {}} disabled />
            </div>
          </div>
        </div>

        <h3 style={{ marginTop: '40px', marginBottom: '20px', fontSize: '16px', fontWeight: '600' }}>Design Specifications</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '12px', fontSize: '14px' }}>
          <strong>Height:</strong>
          <span>28px</span>
          
          <strong>Width:</strong>
          <span>Min 120px, Max 400px, Flexible (consistent across all states)</span>
          
          <strong>Padding:</strong>
          <span>8px horizontal, 2px vertical</span>
          
          <strong>Gap:</strong>
          <span>8px between text and icon</span>
          
          <strong>Border:</strong>
          <span>1px solid Neutral-30 (default)</span>
          
          <strong>Border (Hover/Click):</strong>
          <span>Neutral-60</span>
          
          <strong>Border (Focus):</strong>
          <span>Black with 1px outline (keyboard only)</span>
          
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
          
          <strong>Menu Max Height:</strong>
          <span>240px with scroll</span>
          
          <strong>Menu Shadow:</strong>
          <span>0 4px 12px rgba(0,0,0,0.1)</span>
          
          <strong>Variants:</strong>
          <span>Standard (button-based) and Searchable (input-based with filter)</span>
        </div>
      </div>
    );
  },
};
