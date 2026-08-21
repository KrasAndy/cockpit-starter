import type { Meta, StoryObj } from '@storybook/react';
import { DataTable } from '@krasandy/cockpit-ui';

const meta: Meta<typeof DataTable> = {
  title: 'DataTable/DataTable',
  component: DataTable,
};

export default meta;
type Story = StoryObj<typeof DataTable>;

const sampleData = [
  { id: '1', name: '设备 A', status: 'online', health: 92 },
  { id: '2', name: '设备 B', status: 'warning', health: 78 },
  { id: '3', name: '设备 C', status: 'online', health: 88 },
  { id: '4', name: '设备 D', status: 'offline', health: 0 },
];

export const Default: Story = {
  args: {
    dataSource: sampleData,
    stateMode: 'uncontrolled',
  },
  render: (args) => (
    <DataTable {...args}>
      <DataTable.Toolbar title="设备列表" showFilter showExport showRefresh />
      <DataTable.Column dataIndex="name" title="名称" sorter />
      <DataTable.Column dataIndex="status" title="状态" />
      <DataTable.Column dataIndex="health" title="健康度" sorter />
    </DataTable>
  ),
};