import { addons } from "@storybook/manager-api";
import { create } from "@storybook/theming/create";

// Serve from public/ via staticDirs — do not import the SVG (Vite inlines it as a
// data: URL and breaks the embedded PNG inside the logo).
addons.setConfig({
  theme: create({
    base: "light",
    brandTitle: "Design System",
    brandImage: "/logo.svg",
    brandTarget: "_self",
  }),
});
