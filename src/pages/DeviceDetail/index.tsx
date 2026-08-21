import { DataTable } from '@krasandy/cockpit-ui';
import { dataTableMock } from '../../data/mock';
import styles from './DeviceDetail.module.css';

/**
 * DeviceDetailTemplate — 设备详情
 * 演示:DataTable compound(Toolbar + Column)
 */
export function DeviceDetailTemplate() {
  return (
    <div className={styles.page}>
      <h2 className={styles.title}>设备列表</h2>
      <DataTable
        dataSource={dataTableMock}
        stateMode="uncontrolled"
        pageSize={10}
        rowKey="id"
      >
        <DataTable.Toolbar
          title="设备监控"
          showFilter
          showRefresh
          showExport
          searchPlaceholder="搜索设备名..."
        />
        <DataTable.Column dataIndex="name" title="设备名" sorter />
        <DataTable.Column
          dataIndex="status"
          title="状态"
          filters={[
            { text: '在线', value: 'online' },
            { text: '告警', value: 'warning' },
            { text: '离线', value: 'offline' },
          ]}
          onFilter={(value, record) => record.status === value}
          render={(v) => <span data-status={v}>{String(v)}</span>}
        />
        <DataTable.Column
          dataIndex="value"
          title="健康度"
          sorter={(a, b) => Number(a.value) - Number(b.value)}
          render={(v) => `${v}/100`}
        />
        <DataTable.Column dataIndex="updatedAt" title="更新时间" />
      </DataTable>
    </div>
  );
}