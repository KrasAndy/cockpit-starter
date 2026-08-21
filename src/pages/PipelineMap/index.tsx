import { MapCanvas } from '@krasandy/react-cockpit-map';
import { daqingCenter, deviceMarkers } from '../../data/mock';
import styles from './PipelineMap.module.css';

/**
 * PipelineMapTemplate — 管线地图
 * 演示:MapCanvas 桩线分布 + 点击拓扑
 */
export function PipelineMapTemplate() {
  const stations = deviceMarkers.filter(
    (m) => m.iconKind === 'station' || m.iconKind === 'storage',
  );

  return (
    <div className={styles.page}>
      <MapCanvas
        markers={stations}
        center={daqingCenter}
        zoom={13}
        theme="dark"
        colorMode="type"
        onMarkerClick={(marker) => {
          console.log('点击站点:', marker);
        }}
      />
    </div>
  );
}
