import { MapCanvas } from '@krasandy/react-cockpit-map';
import { SplitPane } from '@krasandy/cockpit-ui';
import { daqingCenter, deviceMarkers } from '../../data/mock';
import styles from './LocationOverview.module.css';

/**
 * LocationOverviewTemplate — 定位总览
 * 演示:SplitPane(可拖拽) + MapCanvas + 列表
 */
export function LocationOverviewTemplate() {
  return (
    <SplitPane
      left={
        <MapCanvas
          markers={deviceMarkers}
          center={daqingCenter}
          zoom={12}
          theme="dark"
          colorMode="type"
        />
      }
      right={
        <div className={styles.list}>
          <h3 className={styles.title}>设备列表</h3>
          <ul>
            {deviceMarkers.map((m) => (
              <li key={m.id} className={styles.item} data-type={m.type}>
                <span className={styles.statusDot} />
                <span>{m.title ?? m.id}</span>
              </li>
            ))}
          </ul>
        </div>
      }
      defaultSplitPercent={65}
      resizable
    />
  );
}
