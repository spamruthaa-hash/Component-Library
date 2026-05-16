# Example: Setting Up a Prototype with the Design System

This guide shows you exactly how to create a new prototype and use the design system.

## Option 1: New Vite + React Project

### Step 1: Create Your Prototype

```bash
# Navigate to where you want to create your prototype
cd d:\Projects

# Create new React + TypeScript project
npm create vite@latest my-prototype -- --template react-ts
cd my-prototype
npm install
```

### Step 2: Link the Design System

```bash
npm link design-system
```

### Step 3: Import and Use Components

**Update `src/main.tsx`:**

```tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import 'design-system/dist/style.css' // Add this line

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

**Update `src/App.tsx`:**

```tsx
import { useState } from 'react'
import { Button, Input, Dropdown } from 'design-system'

function App() {
  const [email, setEmail] = useState('')
  const [country, setCountry] = useState('')

  const countries = [
    { value: 'us', label: 'United States' },
    { value: 'uk', label: 'United Kingdom' },
    { value: 'ca', label: 'Canada' },
  ]

  return (
    <div style={{ padding: '40px', maxWidth: '400px', margin: '0 auto' }}>
      <h1>My Prototype</h1>
      
      <Input
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="name@example.com"
      />

      <div style={{ marginTop: '16px' }}>
        <Dropdown
          label="Country"
          placeholder="Select country"
          options={countries}
          value={country}
          onChange={setCountry}
          searchable
        />
      </div>

      <div style={{ marginTop: '24px' }}>
        <Button 
          category="primary" 
          type="primary" 
          size="M"
          fullWidth
        >
          Get Started
        </Button>
      </div>
    </div>
  )
}

export default App
```

### Step 4: Run Your Prototype

```bash
npm run dev
```

Open http://localhost:5173 and see your design system components in action!

---

## Option 2: Existing React Project

If you already have a React project:

### Step 1: Link the Design System

```bash
cd path/to/your-existing-project
npm link design-system
```

### Step 2: Import CSS

Add to your main entry file (`main.tsx`, `index.tsx`, or `App.tsx`):

```tsx
import 'design-system/dist/style.css';
```

### Step 3: Use Components

```tsx
import { Button, Input, Dropdown, Checkbox, Radio, Toggle } from 'design-system';
```

That's it! Start using components anywhere in your project.

---

## Option 3: Next.js Project

### Step 1: Link the Design System

```bash
cd path/to/your-nextjs-app
npm link design-system
```

### Step 2: Import CSS

Add to `app/layout.tsx` (App Router) or `pages/_app.tsx` (Pages Router):

```tsx
import 'design-system/dist/style.css';
```

### Step 3: Use Components

Components work in both Server and Client components:

```tsx
'use client'; // Add this if using interactive components

import { Button, Input, Dropdown } from 'design-system';
```

---

## Testing Multiple Prototypes

You can link the same design system to multiple projects:

```bash
# Prototype 1
cd d:\Projects\prototype-1
npm link design-system

# Prototype 2
cd d:\Projects\prototype-2
npm link design-system

# Prototype 3
cd d:\Projects\prototype-3
npm link design-system
```

All prototypes will use the same design system. When you update and rebuild the design system, all prototypes automatically get the updates!

---

## Troubleshooting

### "Cannot find module 'design-system'"

1. Make sure you built the design system: `cd "d:\Component Library" && npm run build`
2. Make sure you linked it: `cd "d:\Component Library" && npm link`
3. Make sure you linked it in your prototype: `cd your-prototype && npm link design-system`

### Styles not loading

Make sure you imported the CSS in your main entry file:
```tsx
import 'design-system/dist/style.css';
```

### TypeScript errors

Your prototype needs React types:
```bash
npm install -D @types/react @types/react-dom
```

### After updating design system

Always rebuild:
```bash
cd "d:\Component Library"
npm run build
```

---

## What's Next?

- **See all components**: Run `npm run storybook` in the design system folder
- **Full API reference**: See [USAGE.md](./USAGE.md)
- **Component props**: All components have TypeScript autocomplete
