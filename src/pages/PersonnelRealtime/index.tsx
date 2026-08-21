import { MapCanvas } from '@krasandy/react-cockpit-map';
import { daqingCenter, deviceMarkers, sampleAreaCircles } from '../../data/mock';
import styles from './PersonnelRealtime.module.css';

/**
 * PersonnelRealtimeTemplate — 人员实时分布
 * 演示:MapCanvas areaCircles + scene 色 + heat mode
 */
export function PersonnelRealtimeTemplate() {
  return (
    <div className={styles.page}>
      <MapCanvas
        markers={deviceMarkers.filter((m) => m.iconKind === 'well' || m.iconKind === 'handheld')}
        center={daqingCenter}
        zoom={13}
        theme="dark"
        colorMode="heat"
        areaCircles={sampleAreaCircles}
      />
    </div>
  );
}
