/** Tailwind CSS v4 default box-shadow tokens — https://tailwindcss.com/docs/box-shadow */

export type ElevationToken = {
  token: string;
  className: string;
  value: string;
  usage: string;
};

export const tailwindOuterShadows: ElevationToken[] = [
  {
    token: 'shadow-none',
    className: 'shadow-none',
    value: '0 0 #0000',
    usage: 'Flat surfaces, nested elements with no lift',
  },
  {
    token: 'shadow-2xs',
    className: 'shadow-2xs',
    value: '0 1px rgb(0 0 0 / 0.05)',
    usage: 'Hairline depth, subtle borders on hover',
  },
  {
    token: 'shadow-xs',
    className: 'shadow-xs',
    value: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    usage: 'Chips, tags, compact controls',
  },
  {
    token: 'shadow-sm',
    className: 'shadow-sm',
    value: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
    usage: 'Buttons, inputs, small cards',
  },
  {
    token: 'shadow-md',
    className: 'shadow-md',
    value: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
    usage: 'Dropdowns, popovers, raised cards',
  },
  {
    token: 'shadow-lg',
    className: 'shadow-lg',
    value: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
    usage: 'Modals, drawers, floating panels',
  },
  {
    token: 'shadow-xl',
    className: 'shadow-xl',
    value: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
    usage: 'Dialogs, spotlight overlays',
  },
  {
    token: 'shadow-2xl',
    className: 'shadow-2xl',
    value: '0 25px 50px -12px rgb(0 0 0 / 0.25)',
    usage: 'Hero cards, high-emphasis floating UI',
  },
];

export const tailwindInsetShadows: ElevationToken[] = [
  {
    token: 'inset-shadow-2xs',
    className: 'inset-shadow-2xs',
    value: 'inset 0 1px rgb(0 0 0 / 0.05)',
    usage: 'Pressed states, subtle wells',
  },
  {
    token: 'inset-shadow-xs',
    className: 'inset-shadow-xs',
    value: 'inset 0 1px 2px 0 rgb(0 0 0 / 0.05)',
    usage: 'Input fields, inset tracks',
  },
  {
    token: 'inset-shadow-sm',
    className: 'inset-shadow-sm',
    value: 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)',
    usage: 'Sunken panels, toggle tracks',
  },
];
