# Storybook Controls Guide

## Button Component - Enhanced Controls

### What Changed

The Button component now has a **much easier controls panel** organized into clear sections:

---

## 🎮 How to Use the New Controls

### Open Storybook
Navigate to: **http://localhost:6008** → **Components/Button** → **Playground**

---

## Control Panel Sections

### 📦 **Appearance** Section
Controls for visual style:

1. **Category** (dropdown)
   - ✅ Primary (blue)
   - ✅ Success (green)  
   - ✅ Warning (orange)
   - ✅ Error (red)

2. **Type** (dropdown)
   - ✅ Primary (filled, solid)
   - ✅ Secondary (outlined)
   - ✅ Tertiary (ghost, minimal)
   - ✅ Link (text-only style)

3. **Size** (radio buttons - easy toggle!)
   - ✅ S (small - 32px height)
   - ✅ M (medium - 40px height)
   - ✅ L (large - 48px height)

---

### 📝 **Content** Section

4. **Children** (text input)
   - Type any button text (e.g., "Submit", "Cancel", "Add Item")

5. **Icon Variant** (radio buttons - NEW! 🎉)
   - ✅ **none** - Text only, no icons
   - ✅ **leading** - Icon on the left + text
   - ✅ **trailing** - Text + icon on the right
   - ✅ **icon-only** - Just the icon (no text)

   > **This is the game-changer!** No more fiddling with leadingIcon/trailingIcon props separately. Just click the radio button!

---

### 🔘 **State** Section

6. **Disabled** (checkbox)
   - ✅ Checked = Button is disabled
   - ⬜ Unchecked = Button is active (default, hover, focus, click states work)

---

### 📐 **Layout** Section

7. **Full Width** (checkbox)
   - Make button fill the container width

---

### ⚡ **Events** Section

8. **onClick** - Automatically logs clicks
9. **Button Type** - HTML button type (button/submit/reset)

---

### 🎨 **Style** Section

10. **className** - Add custom CSS classes

---

## Quick Examples in Storybook

### Try These Combinations:

#### Success Button with Leading Icon
- Category: `Success`
- Type: `Primary`
- Size: `M`
- Icon Variant: `leading`
- Children: `Save Changes`

#### Warning Link with Trailing Icon
- Category: `Warning`
- Type: `Link`
- Size: `M`
- Icon Variant: `trailing`
- Children: `Learn More`

#### Error Button (Icon Only)
- Category: `Error`
- Type: `Primary`
- Size: `L`
- Icon Variant: `icon-only`
- Children: (any text, will be replaced with icon)

#### Disabled Secondary Button
- Category: `Primary`
- Type: `Secondary`
- Disabled: `✅ checked`
- Children: `Cannot Click`

---

## Other Helpful Stories

Beyond the **Playground**, check out these stories for quick reference:

### Showcase Stories (See Everything at Once)
- **All Categories** - Compare all 4 color categories side-by-side
- **All Types** - Compare all 4 visual styles side-by-side
- **All Sizes** - Compare all 3 sizes side-by-side
- **Icon Variants** - See all 5 icon configurations
- **All States** - See default vs disabled states

### Design System Matrix
- **Complete visual reference** showing all combinations
- Great for design review and QA testing

---

## Benefits

### Before
- 40+ individual stories (overwhelming!)
- Hard to experiment with different combinations
- Manual prop editing required

### After
- 🎯 **One Playground story** with ALL controls
- 🔄 **Icon Variant** makes icon configuration instant
- 📊 **Organized sections** in the Controls panel
- 🚀 **Quick examples** for common patterns
- 📈 **Showcases** to see all options side-by-side

---

## Summary

**The new "Playground" story is your main tool for experimenting!**

All 5 key aspects from your requirements are now easy to control:

1. ✅ **Category**: 4 options (Primary, Success, Warning, Error)
2. ✅ **Type**: 4 options (Primary, Secondary, Tertiary, Link)
3. ✅ **Size**: 3 options (S, M, L)
4. ✅ **States**: Disabled checkbox (hover/focus/click happen naturally)
5. ✅ **Variant**: 4 options (none, leading, trailing, icon-only) - **NOW SUPER EASY!**

Just open **http://localhost:6008** and navigate to **Components/Button → Playground** to start tweaking!
