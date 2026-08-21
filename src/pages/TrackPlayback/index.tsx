import { MapCanvas } from '@krasandy/react-cockpit-map';
import { sampleTrack } from '../../data/mock';
import styles from './TrackPlayback.module.css';

/**
 * TrackPlaybackTemplate — 轨迹回放
 * 演示:MapCanvas polyline + 沿线数字标注
 */
export function TrackPlaybackTemplate() {
  return (
    <div className={styles.page}>
      <MapCanvas
        polyline={{
          points: sampleTrack,
          color: '#00d4ff',
          weight: 3,
        }}
        pointLabels={{
          positions: sampleTrack,
          color: '#00d4ff',
        }}
        center={sampleTrack[0]}
        zoom={14}
        theme="dark"
        colorMode="type"
      />
    </div>
  );
}
