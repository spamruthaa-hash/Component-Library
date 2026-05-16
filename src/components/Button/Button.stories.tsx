import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { Button, ButtonProps } from './Button';

const PlusIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M12 5V19M5 12H19"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

type ButtonStoryProps = ButtonProps & {
  iconPosition?: 'none' | 'leading' | 'trailing' | 'icon-only';
};

const applyIconPosition = (args: ButtonStoryProps): ButtonProps => {
  const { iconPosition, ...buttonArgs } = args;
  const props: ButtonProps = { ...buttonArgs };

  if (iconPosition === 'leading') {
    props.leadingIcon = <PlusIcon />;
    props.trailingIcon = undefined;
  } else if (iconPosition === 'trailing') {
    props.leadingIcon = undefined;
    props.trailingIcon = <PlusIcon />;
  } else if (iconPosition === 'icon-only') {
    props.leadingIcon = undefined;
    props.trailingIcon = undefined;
    props.children = <PlusIcon />;
  } else {
    props.leadingIcon = undefined;
    props.trailingIcon = undefined;
  }

  return props;
};

const meta = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      name: 'Variants',
      control: 'select',
      options: ['primary', 'secondary', 'tertiary', 'link'],
      description: 'Visual style of the button',
      table: {
        category: 'Properties',
        defaultValue: { summary: 'primary' },
      },
    },
    category: {
      name: 'Color',
      control: 'select',
      options: ['primary', 'success', 'warning', 'error'],
      description: 'Semantic color category',
      table: {
        category: 'Properties',
        defaultValue: { summary: 'primary' },
      },
    },
    children: {
      name: 'Children',
      control: 'text',
      description: 'Label text shown inside the button',
      table: { category: 'Properties' },
      if: { arg: 'iconPosition', neq: 'icon-only' },
    },
    onClick: {
      name: 'onClick',
      action: 'clicked',
      description: 'Called when the button is clicked',
      table: { category: 'Properties' },
    },
    disabled: {
      name: 'isDisabled',
      control: 'boolean',
      description: 'Prevents interaction and applies disabled styles',
      table: {
        category: 'Properties',
        defaultValue: { summary: 'false' },
      },
    },
    size: {
      name: 'size',
      control: 'inline-radio',
      options: ['S', 'M', 'L'],
      description: 'Button dimensions',
      table: {
        category: 'Properties',
        defaultValue: { summary: 'M' },
      },
    },
    iconPosition: {
      name: 'iconPosition',
      control: 'inline-radio',
      options: ['none', 'leading', 'trailing', 'icon-only'],
      description: 'Where to place an icon relative to the label',
      table: {
        category: 'Properties',
        defaultValue: { summary: 'none' },
      },
    },
    fullWidth: {
      control: 'boolean',
      description: 'Stretch the button to the full width of its container',
      table: {
        category: 'Layout',
        defaultValue: { summary: 'false' },
      },
    },
    buttonType: {
      control: 'select',
      options: ['button', 'submit', 'reset'],
      table: { category: 'HTML' },
    },
    leadingIcon: { control: false, table: { disable: true } },
    trailingIcon: { control: false, table: { disable: true } },
    forceState: { control: false, table: { disable: true } },
    className: { control: false, table: { disable: true } },
  },
  args: {
    children: 'Button',
    onClick: fn(),
    category: 'primary',
    type: 'primary',
    size: 'M',
    disabled: false,
    iconPosition: 'none',
    fullWidth: false,
  },
} satisfies Meta<ButtonStoryProps>;

export default meta;
type Story = StoryObj<ButtonStoryProps>;

export const Playground: Story = {
  tags: ['!autodocs'],
  args: {
    children: 'Button',
    category: 'primary',
    type: 'primary',
    size: 'M',
    disabled: false,
    iconPosition: 'none',
    fullWidth: false,
  },
  render: (args: ButtonStoryProps) => {
    const buttonProps = applyIconPosition(args);
    return (
      <div style={{ width: buttonProps.fullWidth ? '400px' : 'auto' }}>
        <Button {...buttonProps} />
      </div>
    );
  },
};

export const Primary: Story = {
  tags: ['!autodocs'],
  args: {
    category: 'primary',
    type: 'primary',
    children: 'Button',
    size: 'M',
  },
};

export const Secondary: Story = {
  tags: ['!autodocs'],
  name: 'Secondary',
  args: {
    category: 'primary',
    type: 'secondary',
    children: 'Button',
    size: 'M',
  },
};

export const Tertiary: Story = {
  tags: ['!autodocs'],
  name: 'Tertiary',
  args: {
    category: 'primary',
    type: 'tertiary',
    children: 'Button',
    size: 'M',
  },
};

export const ButtonAsLink: Story = {
  tags: ['!autodocs'],
  name: 'Button as link',
  args: {
    category: 'primary',
    type: 'link',
    children: 'Button',
    size: 'M',
  },
};

export const ButtonWithIcon: Story = {
  tags: ['!autodocs'],
  name: 'Button with Icon',
  args: {
    category: 'primary',
    type: 'primary',
    children: 'Button',
    leadingIcon: <PlusIcon />,
    size: 'M',
  },
};

export const ButtonWithLeadingIcon: Story = {
  tags: ['!autodocs'],
  name: 'Button with leading Icon',
  args: {
    category: 'primary',
    type: 'primary',
    children: 'Button',
    leadingIcon: <PlusIcon />,
    size: 'M',
  },
};

export const ButtonWithTrailingIcon: Story = {
  tags: ['!autodocs'],
  name: 'Button with Trailing Icon',
  args: {
    category: 'primary',
    type: 'primary',
    children: 'Button',
    trailingIcon: <PlusIcon />,
    size: 'M',
  },
};

export const IconOnly: Story = {
  tags: ['!autodocs'],
  name: 'Icon Only',
  render: () => (
    <Button category="primary" type="primary" size="M" onClick={fn()}>
      <PlusIcon />
    </Button>
  ),
};

export const FullWidth: Story = {
  tags: ['!autodocs'],
  name: 'Full Width',
  render: () => (
    <div style={{ width: '320px' }}>
      <Button category="primary" type="primary" size="M" fullWidth onClick={fn()}>
        Button
      </Button>
    </div>
  ),
};

export const AllVariantsAndSizes: Story = {
  tags: ['!autodocs'],
  name: 'All Variants & Sizes',
  parameters: {
    layout: 'padded',
  },
  render: () => (
    <div style={{ padding: '8px', fontFamily: "'Source Sans Pro', sans-serif" }}>
      <h3 style={{ margin: '0 0 16px', fontSize: '16px', fontWeight: 600 }}>Variants × Color</h3>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'auto repeat(4, 1fr)',
          gap: '16px 12px',
          alignItems: 'center',
          marginBottom: '40px',
        }}
      >
        <div />
        <strong style={{ textAlign: 'center', fontSize: '14px' }}>Primary</strong>
        <strong style={{ textAlign: 'center', fontSize: '14px' }}>Secondary</strong>
        <strong style={{ textAlign: 'center', fontSize: '14px' }}>Tertiary</strong>
        <strong style={{ textAlign: 'center', fontSize: '14px' }}>Link</strong>

        <strong style={{ fontSize: '14px', color: '#1c40ca' }}>Primary</strong>
        <Button category="primary" type="primary" size="M">
          Button
        </Button>
        <Button category="primary" type="secondary" size="M">
          Button
        </Button>
        <Button category="primary" type="tertiary" size="M">
          Button
        </Button>
        <Button category="primary" type="link" size="M">
          Button
        </Button>

        <strong style={{ fontSize: '14px', color: '#007a39' }}>Success</strong>
        <Button category="success" type="primary" size="M">
          Button
        </Button>
        <Button category="success" type="secondary" size="M">
          Button
        </Button>
        <Button category="success" type="tertiary" size="M">
          Button
        </Button>
        <Button category="success" type="link" size="M">
          Button
        </Button>

        <strong style={{ fontSize: '14px', color: '#b94f04' }}>Warning</strong>
        <Button category="warning" type="primary" size="M">
          Button
        </Button>
        <Button category="warning" type="secondary" size="M">
          Button
        </Button>
        <Button category="warning" type="tertiary" size="M">
          Button
        </Button>
        <Button category="warning" type="link" size="M">
          Button
        </Button>

        <strong style={{ fontSize: '14px', color: '#990800' }}>Error</strong>
        <Button category="error" type="primary" size="M">
          Button
        </Button>
        <Button category="error" type="secondary" size="M">
          Button
        </Button>
        <Button category="error" type="tertiary" size="M">
          Button
        </Button>
        <Button category="error" type="link" size="M">
          Button
        </Button>
      </div>

      <h3 style={{ margin: '0 0 16px', fontSize: '16px', fontWeight: 600 }}>Sizes</h3>
      <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
        <Button category="primary" type="primary" size="S" leadingIcon={<PlusIcon />}>
          Button
        </Button>
        <Button category="primary" type="primary" size="M" leadingIcon={<PlusIcon />}>
          Button
        </Button>
        <Button category="primary" type="primary" size="L" leadingIcon={<PlusIcon />}>
          Button
        </Button>
        <Button category="primary" type="primary" size="S">
          <PlusIcon />
        </Button>
        <Button category="primary" type="primary" size="M">
          <PlusIcon />
        </Button>
        <Button category="primary" type="primary" size="L">
          <PlusIcon />
        </Button>
      </div>
    </div>
  ),
};
