# Utility Icon Component

A utility icon button component with interactive states and multiple sizes, designed for clickable icon actions and decorative icon displays.

## Features

- **2 Sizes**: S (24×24px) and M (28×28px)
- **5 Interactive States**: Default, Hover, Focus, Click, and Disabled
- **Flexible Usage**: Can be used as both interactive buttons and non-interactive decorative icons
- **Accessibility**: Full ARIA support and semantic HTML
- **Fully Customizable**: Accepts any SVG or React component as icon content

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `React.ReactNode` | - | Icon content (SVG, React component, etc.) |
| `size` | `'S' \| 'M'` | `'M'` | Size of the icon container |
| `state` | `'default' \| 'hover' \| 'focus' \| 'click' \| 'disabled'` | `'default'` | Visual state of the icon |
| `disabled` | `boolean` | `false` | Whether the icon is disabled (for interactive icons) |
| `onClick` | `() => void` | `undefined` | Click handler - when provided, renders as button |
| `className` | `string` | `''` | Custom CSS class |
| `ariaLabel` | `string` | `undefined` | Accessible label for screen readers |
| `buttonType` | `'button' \| 'submit' \| 'reset'` | `'button'` | HTML button type (for interactive icons) |

## Design System Mapping

### Sizes

- **S (Small)**: 24×24px container with 16×16px icon and 4px padding
- **M (Medium)**: 28×28px container with 20×20px icon and 4px padding

### States

| State | Description | Visual Style |
|-------|-------------|--------------|
| Default | Initial state, no background | Transparent background |
| Hover | Mouse hover feedback | Light primary background (#edf0fd - Primary-10) |
| Focus | Keyboard focus indication | 1px black border |
| Click | Active/pressed state | Darker primary background (#e1e6ff - Primary-20) |
| Disabled | Non-interactive state | Neutral gray background (#f6f7f7 - Neutral-20) with 50% opacity |

## Usage Examples

### Basic Icon Button (Interactive)

```tsx
import { Icon } from './components/Icon';

// Upload icon SVG
const UploadIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="M12 16V4M12 4L7 9M12 4L17 9" stroke="currentColor" strokeWidth="2"/>
    <path d="M3 16V19C3 20.1046 3.89543 21 5 21H19C20.1046 21 21 20.1046 21 19V16" stroke="currentColor" strokeWidth="2"/>
  </svg>
);

function MyComponent() {
  return (
    <Icon 
      size="M" 
      onClick={() => console.log('Upload clicked')}
      ariaLabel="Upload file"
    >
      <UploadIcon />
    </Icon>
  );
}
```

### Non-Interactive Decorative Icon

```tsx
// Decorative icon without onClick - renders as div
<Icon size="S" ariaLabel="Status indicator">
  <CheckIcon />
</Icon>
```

### Icon Toolbar

```tsx
function Toolbar() {
  return (
    <div style={{ display: 'flex', gap: '4px' }}>
      <Icon size="M" onClick={handleUpload} ariaLabel="Upload">
        <UploadIcon />
      </Icon>
      <Icon size="M" onClick={handleSettings} ariaLabel="Settings">
        <SettingsIcon />
      </Icon>
      <Icon size="M" onClick={handleDelete} ariaLabel="Delete">
        <TrashIcon />
      </Icon>
    </div>
  );
}
```

### Different Sizes

```tsx
// Small icon (24×24px) - use 16×16px SVG
<Icon size="S">
  <UploadIcon size={16} />
</Icon>

// Medium icon (28×28px) - use 20×20px SVG
<Icon size="M">
  <UploadIcon size={20} />
</Icon>
```

### Disabled State

```tsx
<Icon 
  size="M" 
  disabled
  onClick={handleAction}
  ariaLabel="Disabled action"
>
  <TrashIcon />
</Icon>
```

### With Button Label

```tsx
<button style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
  <Icon size="S">
    <UploadIcon size={16} />
  </Icon>
  <span>Upload File</span>
</button>
```

### Controlled State (for custom hover/focus effects)

```tsx
const [iconState, setIconState] = useState<'default' | 'hover' | 'focus'>('default');

<Icon 
  size="M" 
  state={iconState}
  onMouseEnter={() => setIconState('hover')}
  onMouseLeave={() => setIconState('default')}
  onFocus={() => setIconState('focus')}
  onBlur={() => setIconState('default')}
>
  <UploadIcon />
</Icon>
```

## Design Tokens

### Colors

- **Primary-10** (`#edf0fd`): Hover state background
- **Primary-20** (`#e1e6ff`): Click/active state background
- **Neutral-20** (`#f6f7f7`): Disabled state background
- **Black** (`#000000`): Focus state border

### Spacing

- **Padding**: 4px (all sides)
- **Border Radius**: 4px

### Sizes

| Size | Container | Icon | Padding |
|------|-----------|------|---------|
| S | 24×24px | 16×16px | 4px |
| M | 28×28px | 20×20px | 4px |

## Accessibility

- **Semantic HTML**: Renders as `<button>` when interactive, `<div>` when decorative
- **ARIA Labels**: Use `ariaLabel` prop for screen reader support
- **Keyboard Navigation**: Full keyboard support with visible focus states
- **Disabled State**: Properly communicated to assistive technologies
- **Role**: Automatically set to "img" for decorative icons with aria-label

## Interactive vs. Non-Interactive

The component automatically determines whether to render as a button or div:

- **Interactive** (renders as `<button>`): When `onClick` prop is provided
- **Non-Interactive** (renders as `<div>`): When no `onClick` prop

```tsx
// Interactive button
<Icon onClick={handleClick}>
  <UploadIcon />
</Icon>

// Decorative icon
<Icon>
  <StatusIcon />
</Icon>
```

## SVG Icon Best Practices

For icons to display correctly and inherit color properly:

1. **Use `currentColor` for stroke/fill**:
   ```tsx
   <path stroke="currentColor" strokeWidth="2" />
   ```

2. **Set appropriate viewBox**:
   ```tsx
   <svg viewBox="0 0 24 24">
   ```

3. **Match SVG size to container**:
   - Size S: Use 16×16px SVG icons
   - Size M: Use 20×20px SVG icons

4. **Remove fixed width/height from SVG** (if using external icons):
   The component will automatically size the SVG based on the `size` prop.

## States Behavior

By default, the component handles states automatically:

- **Default**: No special styling
- **Hover**: Applied on mouse enter (for interactive icons)
- **Focus**: Applied on keyboard focus (focus-visible)
- **Click**: Applied on mouse down/active (for interactive icons)
- **Disabled**: Applied when `disabled={true}`

You can also manually control states using the `state` prop if needed for custom scenarios.

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- CSS transitions for smooth state changes
- Focus-visible for better keyboard navigation UX

## Figma Design Reference

This component matches the Figma design specifications:
- Node ID: `102:10238`
- Component: `XMLC/Atoms/Utility-Icon_Light`
- States: Default, Hover, Focus, Click, Disable
- Sizes: S, M

All sizes, states, colors, and spacing values are extracted directly from the Figma design system.
