# Button Component - Icon Usage Guide

## Icons Are Completely Optional ✅

The Button component is designed to work **with or without icons**. You can use it in any of these ways:

## 1. Text-Only Buttons (No Icons)

The default and most common usage - just text, no icons needed:

```tsx
<Button>Submit</Button>
<Button category="primary" type="primary">Submit</Button>
<Button category="warning" type="secondary">Warning</Button>
<Button category="error" type="tertiary">Delete</Button>
<Button category="success" type="link">Learn More</Button>
```

**Result**: Clean buttons with just text, working perfectly across all:
- ✅ Categories (primary, warning, error, success)
- ✅ Types (primary, secondary, tertiary, link)
- ✅ Sizes (S, M, L)
- ✅ States (default, hover, focus, active, disabled)

## 2. With Leading Icon (Optional)

Add an icon before the text when it helps clarify the action:

```tsx
<Button leadingIcon={<PlusIcon />}>
  Add Item
</Button>

<Button category="success" type="primary" leadingIcon={<CheckIcon />}>
  Confirm
</Button>
```

## 3. With Trailing Icon (Optional)

Add an icon after the text for directional or supplementary meaning:

```tsx
<Button trailingIcon={<ArrowRightIcon />}>
  Next Step
</Button>

<Button category="primary" type="link" trailingIcon={<ExternalLinkIcon />}>
  Open in New Tab
</Button>
```

## 4. With Both Icons (Optional)

Use both when the design calls for symmetry:

```tsx
<Button 
  leadingIcon={<PlusIcon />}
  trailingIcon={<PlusIcon />}
>
  Submit
</Button>
```

## 5. Icon-Only (Children as Icon)

For compact icon buttons, pass the icon as children:

```tsx
<Button category="primary" type="primary" size="M">
  <MenuIcon />
</Button>

<Button category="error" type="tertiary">
  <TrashIcon />
</Button>
```

## Implementation Details

The component intelligently handles icons:

```tsx
// From Button.tsx
{leadingIcon && <span className="ds-button__icon ds-button__icon--leading">{leadingIcon}</span>}
<span className="ds-button__label">{children}</span>
{trailingIcon && <span className="ds-button__icon ds-button__icon--trailing">{trailingIcon}</span>}
```

- **`leadingIcon?`** - Optional prop, only renders if provided
- **`trailingIcon?`** - Optional prop, only renders if provided
- Icons use conditional rendering (`&&`) so no empty spans are created
- Text-only buttons have proper spacing automatically
- Icons maintain 24×24px size with 4px gap

## Storybook Examples

View all variations in Storybook:

### Text-Only Stories
- `TextOnly` - Basic text-only button
- `TextOnlyPrimary`, `TextOnlySecondary`, `TextOnlyTertiary`, `TextOnlyLink`
- `TextOnlyAllTypes` - All types without icons
- `TextOnlyAllCategories` - All categories without icons
- `TextOnlyAllSizes` - All sizes without icons

### Mixed Usage Story
- `MixedIconUsage` - Shows text-only, with leading, with trailing, with both, and icon-only side by side

## Best Practices

### When to Use Icons
✅ **Use icons when they add clarity:**
- Add/Create actions → `<PlusIcon />`
- Delete/Remove actions → `<TrashIcon />`
- Navigation → `<ArrowIcon />`
- External links → `<ExternalLinkIcon />`
- Downloads → `<DownloadIcon />`

❌ **Skip icons when they're redundant:**
- Generic "Submit" or "Cancel" buttons
- Text is already clear
- Space is limited
- Design calls for minimal UI

### Icon Consistency
- Keep icon size at 24×24px
- Use the same icon style (outline/filled) across your app
- Match icon color to text color (automatically handled by CSS)
- Provide accessible labels when using icon-only buttons

## Summary

**The button component is fully flexible:**

| Usage | Props Required | Icons |
|-------|---------------|-------|
| Text-only | Just `children` | None |
| With leading icon | `children` + `leadingIcon` | One before |
| With trailing icon | `children` + `trailingIcon` | One after |
| With both icons | `children` + both icon props | Both sides |
| Icon-only | Icon as `children` | One in center |

**All work with:**
- All categories (primary, warning, error, success)
- All types (primary, secondary, tertiary, link)
- All sizes (S, M, L)
- All states (default, hover, focus, active, disabled)

No configuration needed - just use what you need!
