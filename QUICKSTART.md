# Quick Start - Using Design System in Your Prototype

## Setup (One-Time)

### Step 1: Link the Design System

Open terminal in this folder (`d:\Component Library`) and run:

```bash
npm link
```

You should see: `npm success` message

---

## Using in Your Prototype

### Step 2: Create/Navigate to Your Prototype Project

```bash
cd path/to/your-prototype
```

### Step 3: Link the Design System

```bash
npm link design-system
```

### Step 4: Import and Use

**In your main file (e.g., `main.tsx` or `App.tsx`):**

```tsx
import 'design-system/dist/style.css';
```

**In any component:**

```tsx
import { Button, Input, Dropdown } from 'design-system';

function MyComponent() {
  return (
    <>
      <Input 
        label="Email" 
        placeholder="name@example.com"
      />
      
      <Button category="primary" type="primary" size="M">
        Submit
      </Button>
    </>
  );
}
```

---

## When You Update the Design System

After making changes to this design system:

```bash
npm run build
```

Your prototype will automatically use the updated version!

---

## Need Help?

- **Full documentation**: See [USAGE.md](./USAGE.md)
- **Component reference**: Run `npm run storybook` 
- **Unlink**: Run `npm unlink design-system` in your prototype

---

## Available Components

- **Button** - Various categories, types, sizes, with icons
- **Input** - Text inputs with optional leading/trailing icons  
- **Dropdown** - Standard and searchable variants with Size M menu
- **Checkbox** - With checked, indeterminate, disabled states
- **Radio** - Radio buttons with grouping
- **Toggle** - On/off switch
- **Label** - Status badges (in-progress, completed, paused)
- **Tooltip** - Directional tooltips (top, bottom, left, right)
- **Icon** - Utility icon button (Size S/M)
- **Select** - Checkmark indicator

All components include TypeScript types and full accessibility support!
