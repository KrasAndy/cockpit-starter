import { MapCanvas } from '@krasandy/react-cockpit-map';
import { ResponsiveGrid, GridCell } from '@krasandy/cockpit-ui';
import { daqingCenter, deviceMarkers } from '../../data/mock';
import styles from './GIS.module.css';

/**
 * GISTemplate — GIS 总览
 * 演示:MapCanvas + ResponsiveGrid preset
 */
export function GISTemplate() {
  return (
    <div className={styles.page}>
      <ResponsiveGrid preset="bigScreen" rows={6} cols={8} gap={8}>
        <GridCell x={1} y={1} w={6} h={6}>
          <MapCanvas
            markers={deviceMarkers}
            center={daqingCenter}
            zoom={12}
            theme="dark"
            colorMode="type"
          />
        </GridCell>
        <GridCell x={7} y={1} w={2} h={3}>
          <div className={styles.panel}>
            <h3 className={styles.title}>设备统计</h3>
            <ul className={styles.stats}>
              <li>在线: <strong>{deviceMarkers.filter((m) => m.type === 'normal').length}</strong></li>
              <li>告警: <strong>{deviceMarkers.filter((m) => m.type === 'alert').length}</strong></li>
              <li>离线: <strong>{deviceMarkers.filter((m) => m.type === 'offline').length}</strong></li>
            </ul>
          </div>
        </GridCell>
        <GridCell x={7} y={4} w={2} h={3}>
          <div className={styles.panel}>
            <h3 className={styles.title}>类型分布</h3>
            <ul className={styles.stats}>
              {['well', 'pump', 'station', 'storage', 'handheld'].map((k) => (
                <li key={k}>{k}: <strong>{deviceMarkers.filter((m) => m.iconKind === k).length}</strong></li>
              ))}
            </ul>
          </div>
        </GridCell>
      </ResponsiveGrid>
    </div>
  );
}
