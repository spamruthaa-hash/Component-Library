# Design System Usage Guide

## Quick Start (3 Steps)

### 1. Build the Design System
```bash
cd "d:\Component Library"
npm run build
```

### 2. Link the Design System
```bash
npm link
```

### 3. Use in Your Prototype
In your prototype project:
```bash
npm link design-system
```

That's it! You're ready to import components.

---

## Using Components in Your Prototype

### Install React (if not already installed)
```bash
npm install react react-dom
npm install -D @types/react @types/react-dom
```

### Import Components and Styles

```tsx
// In your main file (e.g., App.tsx or main.tsx)
import 'design-system/dist/style.css';

// Import components
import { Button, Input, Dropdown, Checkbox, Radio, Toggle, Label, Tooltip, Icon, Select } from 'design-system';
import { useState } from 'react';
```

---

## Component Examples

### Button
```tsx
<Button category="primary" type="primary" size="M">
  Click Me
</Button>

<Button 
  category="warning" 
  type="secondary" 
  size="L"
  leadingIcon={<PlusIcon />}
>
  Add Item
</Button>
```

**Props:**
- `category`: 'primary' | 'warning' | 'error' | 'success'
- `type`: 'primary' | 'secondary' | 'tertiary' | 'link'
- `size`: 'S' | 'M' | 'L'
- `leadingIcon`, `trailingIcon`: React node
- `disabled`, `fullWidth`: boolean

### Input
```tsx
<Input 
  label="Email"
  type="email"
  placeholder="name@example.com"
  required
/>

<Input 
  label="Search"
  placeholder="Search..."
  leadingIcon={<SearchIcon />}
  trailingIcon={<ClearIcon />}
/>
```

**Props:**
- `type`: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url'
- `size`: 'small' | 'medium' | 'large'
- `leadingIcon`, `trailingIcon`: React node
- `label`, `helperText`, `errorMessage`: string
- `error`, `disabled`, `required`: boolean

### Dropdown (Standard)
```tsx
const [value, setValue] = useState('');

<Dropdown 
  label="Country"
  placeholder="Select country"
  options={[
    { value: 'us', label: 'United States' },
    { value: 'uk', label: 'United Kingdom' },
    { value: 'ca', label: 'Canada' }
  ]}
  value={value}
  onChange={setValue}
/>
```

### Dropdown (Searchable)
```tsx
<Dropdown 
  label="Search Country"
  placeholder="Type to search..."
  options={countries}
  value={value}
  onChange={setValue}
  searchable
/>
```

**Props:**
- `options`: Array of `{ value: string, label: string, disabled?: boolean }`
- `value`: string (selected value)
- `onChange`: (value: string) => void
- `searchable`: boolean (enables type-to-filter)
- `label`, `helperText`, `errorMessage`: string
- `error`, `disabled`, `required`: boolean

### Checkbox
```tsx
<Checkbox 
  checked={checked}
  onChange={(e) => setChecked(e.target.checked)}
  label="Accept terms"
/>

<Checkbox 
  checked={true}
  indeterminate={true}
  label="Select all"
/>
```

**Props:**
- `checked`: boolean
- `indeterminate`: boolean (shows dash instead of checkmark)
- `disabled`: boolean
- `label`: string

### Radio
```tsx
<Radio 
  checked={value === 'option1'}
  onChange={() => setValue('option1')}
  name="plan"
  label="Monthly"
/>

<Radio 
  checked={value === 'option2'}
  onChange={() => setValue('option2')}
  name="plan"
  label="Yearly"
/>
```

**Props:**
- `checked`: boolean
- `name`: string (group radios together)
- `disabled`: boolean
- `label`: string

### Toggle
```tsx
<Toggle 
  checked={enabled}
  onChange={(e) => setEnabled(e.target.checked)}
  label="Enable notifications"
/>
```

**Props:**
- `checked`: boolean
- `disabled`: boolean
- `label`: string

### Label (Status Badge)
```tsx
<Label type="in-progress">Processing</Label>
<Label type="completed">Done</Label>
<Label type="paused">On Hold</Label>
```

**Props:**
- `type`: 'in-progress' | 'completed' | 'paused'

### Tooltip
```tsx
<Tooltip content="Save changes" direction="top">
  <button>💾</button>
</Tooltip>

<Tooltip content="Delete item" direction="right">
  <Icon size="M">
    <TrashIcon />
  </Icon>
</Tooltip>
```

**Props:**
- `content`: React node (tooltip text)
- `children`: React node (trigger element)
- `direction`: 'top' | 'bottom' | 'left' | 'right'

### Icon (Utility Icon Button)
```tsx
<Icon 
  size="M"
  onClick={handleClick}
  ariaLabel="Upload file"
>
  <UploadIcon />
</Icon>
```

**Props:**
- `size`: 'S' | 'M' (24px or 28px container)
- `disabled`: boolean
- `ariaLabel`: string (for accessibility)
- `children`: SVG icon component

### Select (Checkmark Indicator)
```tsx
<Select 
  selected={isSelected}
  onClick={() => setSelected(!isSelected)}
  ariaLabel="Select item"
/>
```

**Props:**
- `selected`: boolean
- `disabled`: boolean
- `ariaLabel`: string

---

## Complete Example

```tsx
import { useState } from 'react';
import {
  Button,
  Input,
  Dropdown,
  Checkbox,
  Radio,
  Toggle,
  Label
} from 'design-system';
import 'design-system/dist/style.css';

function RegistrationForm() {
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('');
  const [plan, setPlan] = useState('monthly');
  const [terms, setTerms] = useState(false);
  const [notifications, setNotifications] = useState(true);

  const countries = [
    { value: 'us', label: 'United States' },
    { value: 'uk', label: 'United Kingdom' },
    { value: 'ca', label: 'Canada' },
    { value: 'au', label: 'Australia' }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ email, country, plan, terms, notifications });
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: '400px', padding: '20px' }}>
      <h2>Sign Up</h2>
      
      <Input
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="name@example.com"
        required
      />

      <Dropdown
        label="Country"
        placeholder="Select your country"
        options={countries}
        value={country}
        onChange={setCountry}
        searchable
        required
      />

      <div style={{ marginTop: '16px' }}>
        <strong>Billing Plan:</strong>
        <Radio
          checked={plan === 'monthly'}
          onChange={() => setPlan('monthly')}
          name="plan"
          label="Monthly - $10/mo"
        />
        <Radio
          checked={plan === 'yearly'}
          onChange={() => setPlan('yearly')}
          name="plan"
          label="Yearly - $100/yr"
        />
      </div>

      <Toggle
        checked={notifications}
        onChange={(e) => setNotifications(e.target.checked)}
        label="Email notifications"
      />

      <Checkbox
        checked={terms}
        onChange={(e) => setTerms(e.target.checked)}
        label="I accept the terms and conditions"
        required
      />

      <Button 
        category="primary" 
        type="primary" 
        size="M"
        disabled={!terms}
        fullWidth
      >
        Create Account
      </Button>

      <Label type="in-progress">Beta</Label>
    </form>
  );
}

export default RegistrationForm;
```

---

## Updating the Design System

When you make changes to the design system:

```bash
# 1. Make your changes
# 2. Rebuild
cd "d:\Component Library"
npm run build

# 3. Changes are automatically available in linked prototypes!
```

---

## Unlinking (if needed)

In your prototype:
```bash
npm unlink design-system
npm install
```

In the design system:
```bash
npm unlink
```

---

## Viewing Documentation

Start Storybook to browse all components and their props:

```bash
cd "d:\Component Library"
npm run storybook
```

Opens at: http://localhost:6006

---

## Troubleshooting

### "Module not found: design-system"
- Make sure you ran `npm link` in the design system folder
- Make sure you ran `npm link design-system` in your prototype
- Rebuild the design system: `npm run build`

### Styles not loading
- Ensure you imported the CSS: `import 'design-system/dist/style.css'`
- Add it to your main entry file (main.tsx or App.tsx)

### TypeScript errors
- Make sure your prototype has React types installed:
  ```bash
  npm install -D @types/react @types/react-dom
  ```

### Component props not showing
- The design system includes TypeScript definitions
- Your IDE should show autocomplete for all props

---

## Design Tokens

The design system uses these design tokens (available via CSS variables):

### Colors
- Primary: `--primary-10` to `--primary-120`
- Neutral: `--neutral-10` to `--neutral-140`
- Semantic: Red, Orange, Yellow, Green, Blue

### Typography
- Font: Source Sans Pro (automatically loaded)
- Sizes: 12px (XXS) to 28px (XXXXL)
- Weights: 400 (Regular), 600 (SemiBold), 700 (Bold)

### Spacing
- Gap: 4px (XXXS) to 24px (L)
- Border radius: 4px (S) to 20px (XXL)

All styling is handled by the imported CSS - no additional configuration needed!
