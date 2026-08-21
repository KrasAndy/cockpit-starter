import type { Meta, StoryObj } from '@storybook/react';
import { LayoutShell } from '@krasandy/cockpit-ui';

const meta: Meta<typeof LayoutShell> = {
  title: 'Layout/LayoutShell',
  component: LayoutShell,
};

export default meta;
type Story = StoryObj<typeof LayoutShell>;

export const Default: Story = {
  args: {
    sidebar: (
      <div style={{ padding: 16, color: '#e8eef7' }}>Sidebar Content</div>
    ),
    header: (
      <div style={{ padding: '0 16px', color: '#e8eef7' }}>Header Content</div>
    ),
    children: (
      <div style={{ padding: 16, color: '#e8eef7' }}>Main Content</div>
    ),
  },
};