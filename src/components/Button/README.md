# Button Component

A comprehensive button component built to match the Figma design system specifications.

## Design System Mapping

This component is built from the Figma file:
- **File**: PubC - Style and Component Library
- **Component**: Atoms/Action-Button_Light
- **Node ID**: 98:568

## Props

### `category`
Defines the semantic meaning and color palette of the button.

- `'primary'` (default) - Primary brand color (blue)
- `'warning'` - Warning state (orange)
- `'error'` - Error/danger state (red)  
- `'success'` - Success state (green)

### `type`
Defines the visual weight and style of the button.

- `'primary'` (default) - Filled background, highest emphasis
- `'secondary'` - Lighter background, medium emphasis
- `'tertiary'` - Transparent background, low emphasis
- `'link'` - Underlined text link style

### `size`
Controls the button dimensions and text size.

- `'S'` - Small (32px height, 14px text)
- `'M'` (default) - Medium (36px height, 16px text)
- `'L'` - Large (40px height, 16px text)

### `disabled`
Boolean. Disables the button and reduces opacity to 50%.

### `children`
The button label text or icon content.

### `leadingIcon`
**Optional** React element to display before the label. Mutually exclusive with `trailingIcon` — use one icon side at a time.

### `trailingIcon`
**Optional** React element to display after the label. Mutually exclusive with `leadingIcon` — use one icon side at a time.

### `fullWidth`
Boolean. Makes the button expand to fill its container width.

### `buttonType`
HTML button type: `'button'` | `'submit'` | `'reset'` (default: `'button'`)

### `onClick`
Click event handler function.

### `className`
Additional CSS classes to apply.

## Design Token Mappings

### Colors (from Color.json)

**Primary Category:**
- Default: Primary-80 (#1c40ca)
- Hover: Primary-70 (#2c52de)
- Active: Primary-90 (#0d2fb1)
- Light backgrounds: Primary-10, Primary-20, Primary-30

**Warning Category:**
- Default: Orange-60 (#e66605)
- Hover: Orange-80 (#b94f04)
- Active: Orange-100 (#642c02)

**Error Category:**
- Default: Red-60 (#d10b00)
- Hover: Red-80 (#990800)
- Active: Red-100 (#5c0011)

**Success Category:**
- Default: Green-60 (#007a39)
- Hover: Green-80 (#005728)
- Active: Green-100 (#003d1c)

### Typography (from Typography.json)

- **Font Family**: Source Sans Pro
- **Font Weight**: 600 (SemiBold)
- **Size S**: Font-Size/XS (14px), Line-Height/S (20px)
- **Size M & L**: Font-Size/S (16px), Line-Height/S (20px), Letter-spacing/XS (-0.5px)

### Spacing (from Spacing.json)

- **Border Radius**: Corner-Radius/S (4px)
- **Icon Gap**: Gap/XXXS (4px)
- **Size S Padding**: 4px vertical, 8px horizontal
- **Size M Padding**: 6px vertical, 8px horizontal
- **Size L Padding**: 8px all sides
- **Icon Size**: 24x24px

## Usage Examples

### Text-Only Buttons (No Icons)
Icons are **completely optional**. Buttons work perfectly without any icons:

```tsx
// Text-only primary button
<Button>Submit</Button>

// Text-only with all props
<Button category="primary" type="primary" size="M">
  Submit
</Button>

// Text-only secondary
<Button category="primary" type="secondary">
  Cancel
</Button>

// Text-only tertiary
<Button category="warning" type="tertiary">
  Reset
</Button>

// Text-only link
<Button category="primary" type="link">
  Learn More
</Button>
```

### With Icons (Optional)
Icons are optional. Add them only when needed:

```tsx
// With leading icon
<Button leadingIcon={<PlusIcon />}>
  Add Item
</Button>

// With trailing icon
<Button trailingIcon={<ArrowIcon />}>
  Next Step
</Button>

// Icon only (pass icon as children)
<Button>
  <IconComponent />
</Button>
```

### Different Categories
```tsx
<Button category="primary">Primary Action</Button>
<Button category="warning">Warning Action</Button>
<Button category="error">Delete</Button>
<Button category="success">Confirm</Button>
```

### Different Types
```tsx
<Button type="primary">High Emphasis</Button>
<Button type="secondary">Medium Emphasis</Button>
<Button type="tertiary">Low Emphasis</Button>
<Button type="link">Text Link</Button>
```

### Different Sizes
```tsx
<Button size="S">Small</Button>
<Button size="M">Medium</Button>
<Button size="L">Large</Button>
```

### Icon Only
```tsx
<Button size="M">
  <IconComponent />
</Button>
```

### Disabled State
```tsx
<Button disabled>Disabled</Button>
```

### Form Submit Button
```tsx
<Button buttonType="submit" category="primary">
  Submit Form
</Button>
```

## States

The button automatically handles these interaction states:

- **Default** - Normal resting state
- **Hover** - Mouse over state (not on disabled)
- **Focus** - Keyboard focus with visible outline
- **Active** - Mouse click/pressed state
- **Disabled** - 50% opacity, no pointer events

## Accessibility

- Uses semantic `<button>` element
- Supports keyboard navigation
- Visible focus indicators
- Disabled state properly prevents interaction
- Supports all standard button types (button, submit, reset)

## Design System Compliance

This component matches the Figma specifications for:
- ✅ All 4 categories (Primary, Warning, Error, Success)
- ✅ All 4 types (Primary, Secondary, Tertiary, Link)
- ✅ All 3 sizes (S, M, L)
- ✅ All 5 states (Default, Hover, Focus, Click, Disable)
- ✅ All icon variants (None, Leading, Trailing, Both)
- ✅ Exact color tokens from design system
- ✅ Exact spacing and typography tokens
- ✅ Proper border radius and styling

## Storybook

View all button variations in Storybook at:
`http://localhost:6007/?path=/story/components-button`

Interactive stories include:
- Individual size, category, and type examples
- Complete matrices showing all combinations
- Icon variations
- Disabled states
- Interactive controls to test all props
