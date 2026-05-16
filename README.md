# Design System

A comprehensive, reusable design system built with React, TypeScript, and Storybook.

## Using This Design System in Your Prototypes

**Quick Setup (3 steps):**

1. Build the design system: `npm run build`
2. Link it: `npm link`
3. In your prototype: `npm link design-system`

Then import components:
```tsx
import { Button, Input, Dropdown } from 'design-system';
import 'design-system/dist/style.css';
```

**📖 Documentation:**
- **[QUICKSTART.md](./QUICKSTART.md)** - Simple 3-step setup guide
- **[USAGE.md](./USAGE.md)** - Complete component examples and API reference
- **Storybook** - Run `npm run storybook` to browse all components

---

## What's Included

### Foundation
- **Colors** - Semantic color palette with accessibility guidelines
- **Typography** - Source Sans Pro font family with consistent scales
- **Spacing** - Harmonious spacing, borders, and border radius values

### Components
- **Button** - Versatile button component with 4 categories (primary, warning, error, success), 4 types (primary, secondary, tertiary, link), 3 sizes, and optional icons
- **Input** - Accessible text input with optional leading/trailing icons, labels, validation, helper text, and 3 sizes
- **Dropdown** - Accessible dropdown select with keyboard navigation, searchable options, disabled states, and full form support
- **Utility Icon** - Interactive utility icon button with 2 sizes and 5 states (default, hover, focus, click, disabled)
- **Checkbox** - Checked, intermediate, and unchecked states with hover, focus, and disabled styles
- **Radio** - Selected and unselected radio states with hover, focus, and disabled styles
- **Toggle** - On/off switch with hover, focus, and disabled styles
- **Select** - Compact selected/unselected check indicator
- **Label** - Status label/badge with 3 types (in-progress, paused, completed) with icons
- **Tooltip** - Directional tooltip with 4 positions (top, bottom, left, right)

## Quick Start

### Installation

```bash
npm install
```

### Running Storybook

```bash
npm run storybook
```

This will start Storybook on `http://localhost:6006` where you can explore all components and design tokens.

### Development

```bash
npm run dev
```

### Building

```bash
npm run build
npm run build-storybook
```

## Using Components

Import components into your React application:

```tsx
import { Button, Checkbox, Dropdown, Icon, Input, Label, Radio, Select, Toggle, Tooltip } from './src/components';

// Icon SVG component
const UploadIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M8 11V3M8 3L5 6M8 3L11 6" stroke="currentColor" strokeWidth="1.5"/>
  </svg>
);

const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M11 11L14 14" stroke="currentColor" strokeWidth="1.5"/>
  </svg>
);

function MyForm() {
  return (
    <form>
      {/* Input with leading icon */}
      <Input 
        label="Search"
        placeholder="Search..."
        leadingIcon={<SearchIcon />}
      />

      {/* Input with trailing icon */}
      <Input 
        label="Upload"
        placeholder="Choose file..."
        trailingIcon={<UploadIcon />}
      />
      
      {/* Input with both icons */}
      <Input 
        label="Email Address"
        type="email"
        placeholder="name@example.com"
        leadingIcon={<SearchIcon />}
        trailingIcon={<UploadIcon />}
        required
      />

      {/* Standard dropdown */}
      <Dropdown 
        label="Country"
        placeholder="Select your country"
        options={[
          { value: 'us', label: 'United States' },
          { value: 'uk', label: 'United Kingdom' },
          { value: 'ca', label: 'Canada' },
        ]}
        value={selectedCountry}
        onChange={setSelectedCountry}
        required
      />

      {/* Searchable dropdown with filter */}
      <Dropdown 
        label="Search Country"
        placeholder="Type to search..."
        options={[
          { value: 'us', label: 'United States' },
          { value: 'uk', label: 'United Kingdom' },
          { value: 'ca', label: 'Canada' },
          { value: 'au', label: 'Australia' },
          { value: 'de', label: 'Germany' },
        ]}
        value={searchCountry}
        onChange={setSearchCountry}
        searchable
        helperText="Type to filter options"
      />
      
      <Button category="primary" type="primary" size="M">
        Submit
      </Button>
      
      {/* Icon button */}
      <Icon size="M" onClick={handleUpload} ariaLabel="Upload">
        <UploadIcon />
      </Icon>

      <Checkbox checked label="Accept terms" />
      <Radio checked name="plan" label="Monthly" />
      <Toggle checked label="Notifications" />
      <Select selected ariaLabel="Selected option" />
      <Label type="in-progress">Processing</Label>
      
      {/* Tooltip wraps around the trigger element */}
      <Tooltip direction="top" content="Redo">
        <button>Icon Button</button>
      </Tooltip>
    </form>
  );
}
```

## Project Structure

```
design-system/
├── .storybook/              # Storybook configuration
│   ├── main.ts
│   └── preview.ts
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Button/
│   │   │   ├── Button.tsx
│   │   │   ├── Button.css
│   │   │   ├── Button.stories.tsx
│   │   │   ├── README.md
│   │   │   └── index.ts
│   │   ├── Input/
│   │   │   ├── Input.tsx
│   │   │   ├── Input.css
│   │   │   ├── Input.stories.tsx
│   │   │   └── index.ts
│   │   ├── Icon/
│   │   │   ├── Icon.tsx
│   │   │   ├── Icon.css
│   │   │   ├── Icon.stories.tsx
│   │   │   ├── README.md
│   │   │   └── index.ts
│   │   ├── Checkbox/
│   │   ├── Radio/
│   │   ├── Toggle/
│   │   ├── Select/
│   │   ├── Label/
│   │   ├── Tooltip/
│   │   └── index.ts
│   └── stories/             # Foundation documentation
│       ├── Introduction.stories.mdx
│       └── foundation/
│           ├── Colors.stories.mdx
│           ├── Typography.stories.mdx
│           └── Spacing.stories.mdx
├── Color.json               # Design tokens from Figma
├── Typography.json
├── Spacing.json
├── package.json
└── README.md
```

## Design Tokens

The design system is built on design tokens exported from Figma:

### Colors (`Color.json`)
- White/Black base colors
- Neutral palette (10-140)
- Primary brand colors (10-120)
- Semantic colors (Orange, Red, Yellow, Green, Blue)

### Typography (`Typography.json`)
- Font family: Source Sans Pro
- Font weights: Regular (400), SemiBold (600), Bold (700)
- Font sizes: XXS (12px) to XXXXL (28px)
- Line heights: XXXS (8px) to XXXXL (52px)

### Spacing (`Spacing.json`)
- Gap sizes: XXXS (4px) to L (24px)
- Stroke widths: S (1px), M (2px), L (4px)
- Corner radius: S (4px) to XXL (20px)

## Component Guidelines

### Button Component

**Categories:**
- `primary` - Main brand actions (blue)
- `warning` - Warning actions (orange)
- `error` - Destructive actions (red)
- `success` - Success actions (green)

**Types:**
- `primary` - Filled buttons with solid background
- `secondary` - Outlined buttons with border
- `tertiary` - Ghost buttons, minimal style
- `link` - Text-only link-style buttons

**Sizes:**
- `S` - Small (32px height)
- `M` - Medium (40px height, default)
- `L` - Large (48px height)

**Icon Support:**
- Optional leading icon
- Optional trailing icon
- Icon-only buttons
- Text-only buttons

**States:**
- Default, Hover, Active, Focus, Disabled

### Input Component

**Features:**
- Multiple input types (text, email, password, number, tel, url)
- Three sizes (small: 24px, medium: 28px, large: 36px)
- Optional leading and trailing icons
- Label and helper text support
- Error state with error messages
- Full accessibility support
- Required field indication
- Flexible width (min 120px, max 400px)

**States:**
- Default, Hover, Focus, Error, Disabled

**Design Specifications:**
- Border: 1px solid (Neutral-30 default, Neutral-60 hover, Black focus)
- Border radius: 4px
- Padding: 8px horizontal, 2px vertical
- Gap: 8px between icons and input
- Icon size: 16×16px
- Font: Source Sans Pro Regular, 16px, -0.5px letter spacing

### Dropdown Component

**Features:**
- Custom dropdown select with full keyboard navigation
- **Two Variants:**
  - **Standard**: Button-based dropdown with click to open
  - **Searchable**: Input-based with type-to-filter functionality
- Arrow keys to navigate options
- Enter/Space to select
- Escape to close
- Optional disabled options
- Real-time search/filter in searchable variant
- Label and helper text support
- Error state with error messages
- Full accessibility (ARIA roles and attributes)
- Hidden native select for form submission
- Consistent width across all states (no layout shift)
- Flexible width (min 120px, max 400px)
- Scrollable menu for long lists (max height 240px)

**States:**
- Default (closed with caret down)
- Open (expanded with caret up)
- Hover, Focus (keyboard only), Error, Disabled
- Selected option with checkmark icon
- "No results" message in searchable variant

**Design Specifications (Input Field):**
- Height: 28px
- Border: 1px solid (Neutral-30 default, Neutral-60 open/hover, Black focus)
- Border radius: 4px
- Padding: 8px horizontal, 2px vertical
- Gap: 8px between text and arrow icon
- Arrow icon: 10×5px (arrow_drop_down/up from Material Design)
- Font: Source Sans Pro Regular, 16px, -0.5px letter spacing
- Width: Consistent in all states (box-shadow ensures no layout shift)

**Menu Specifications (Size M - for input fields):**
- Padding: 6px vertical, 8px left, 16px right
- Gap: 4px between checkmark and text
- Checkmark icon: 20×20px (shown only on selected item)
- Font: Source Sans Pro Regular, 14px, 0px letter spacing
- Line height: 20px
- Background colors:
  - Default: White
  - Hover: Primary-10 (#edf0fd)
  - Selected/Click: Primary-20 (#e1e6ff)
  - Disabled: Neutral-10 (#fbfbfb)
- Menu shadow: 0 4px 12px rgba(0,0,0,0.1)

### Utility Icon Component

**Sizes:**
- `S` - Small (24×24px container, 16×16px icon)
- `M` - Medium (28×28px container, 20×20px icon)

**States:**
- `default` - Transparent background
- `hover` - Light primary background
- `focus` - Black border for keyboard navigation
- `click` - Darker primary background
- `disabled` - Gray background with reduced opacity

**Modes:**
- Interactive (with onClick) - Renders as button
- Decorative (without onClick) - Renders as div

**Features:**
- Accepts any SVG or React component
- Automatic state handling for hover/focus/click
- Full keyboard navigation support
- ARIA label support

### Selection Controls

**Checkbox:**
- `checked` - Shows the selected check mark
- `indeterminate` - Shows the intermediate dash state
- `disabled` - Shows the disabled design state

**Radio:**
- `checked` - Shows selected or unselected state
- `name` - Groups radio options together
- `disabled` - Shows the disabled design state

**Toggle:**
- `checked` - Switches between on and off
- Uses `role="switch"` for screen readers
- Supports disabled, hover, and keyboard focus states

**Select:**
- `selected` - Shows or hides the check indicator
- Can be used as a passive indicator or clickable button

## Accessibility

All components are built with accessibility in mind:
- Proper ARIA labels and roles
- Keyboard navigation support
- Focus indicators
- Color contrast ratios meeting WCAG AA/AAA standards
- Semantic HTML structure

## Browser Support

- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)

## Technology Stack

- **React 18.3** - UI framework
- **TypeScript 5.6** - Type safety
- **Storybook 8.3** - Component documentation
- **Vite 5.4** - Build tool
- **CSS** - Styling (no preprocessor needed)

## Adding New Components

When creating new components:

1. Create component folder in `src/components/`
2. Add component files:
   - `ComponentName.tsx` - Component logic
   - `ComponentName.css` - Component styles
   - `ComponentName.stories.tsx` - Storybook stories
   - `index.ts` - Clean exports
3. Use design tokens from foundation
4. Include all common states
5. Add comprehensive Storybook stories
6. Ensure accessibility standards
7. Export from `src/components/index.ts`

## Scripts

- `npm run dev` - Start Vite development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run storybook` - Start Storybook development server
- `npm run build-storybook` - Build static Storybook

## License

This design system is for internal use.

## Contributing

When contributing:
1. Follow existing component patterns
2. Use design tokens consistently
3. Document with Storybook stories
4. Ensure accessibility
5. Include TypeScript types
6. Test across supported browsers
