import type { Meta, StoryObj } from '@storybook/react';
import { ResponsiveGrid, GridCell } from '@krasandy/cockpit-ui';

const meta: Meta<typeof ResponsiveGrid> = {
  title: 'Layout/ResponsiveGrid',
  component: ResponsiveGrid,
};

export default meta;
type Story = StoryObj<typeof ResponsiveGrid>;

export const BigScreen: Story = {
  args: { preset: 'bigScreen', rows: 6, cols: 8, gap: 8 },
  render: (args) => (
    <div style={{ height: 400 }}>
      <ResponsiveGrid {...args}>
        <GridCell x={1} y={1} w={4} h={3}>
          <div style={{ padding: 16 }}>Cell 1</div>
        </GridCell>
        <GridCell x={5} y={1} w={4} h={3}>
          <div style={{ padding: 16 }}>Cell 2</div>
        </GridCell>
        <GridCell x={1} y={4} w={8} h={3}>
          <div style={{ padding: 16 }}>Cell 3</div>
        </GridCell>
      </ResponsiveGrid>
    </div>
  ),
};

export const Desktop: Story = {
  args: { preset: 'desktop', gap: 8 },
};

export const Mobile: Story = {
  args: { preset: 'mobile', gap: 4 },
};