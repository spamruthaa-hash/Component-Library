import type { Preview } from "@storybook/react";
import "../src/styles/tailwind.css";

const preview: Preview = {
  parameters: {
    options: {
      storySort: {
        order: [
          'Introduction',
          'Foundation',
          ['Colors', 'Elevation', 'Spacing', 'Typography'],
          'Components',
          [
            'Accordion',
            'Breadcrumb',
            'Button',
            'Form',
            'Loader',
            'Pagination',
            ['Button', 'Docs', 'Playground'],
          ],
        ],
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    layout: "centered",
    backgrounds: {
      default: "light",
      values: [
        {
          name: "light",
          value: "#ffffff",
        },
        {
          name: "dark",
          value: "#1a1a1a",
        },
      ],
    },
    actions: { argTypesRegex: "^on[A-Z].*" },
  },
};

export default preview;
