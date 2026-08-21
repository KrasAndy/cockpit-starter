import { NavLink } from 'react-router-dom';
import styles from './Sidebar.module.css';

const menuItems = [
  { path: '/gis', label: 'GIS 总览', icon: '🗺️' },
  { path: '/bigscreen', label: '驾驶舱大屏', icon: '📺' },
  { path: '/personnel-realtime', label: '人员实时', icon: '👥' },
  { path: '/track-playback', label: '轨迹回放', icon: '🎯' },
  { path: '/location-overview', label: '定位总览', icon: '📍' },
  { path: '/device-detail', label: '设备详情', icon: '🔧' },
  { path: '/pipeline-map', label: '管线地图', icon: '🛢️' },
];

export function Sidebar() {
  return (
    <nav className={styles.sidebar} data-testid="app-sidebar">
      <div className={styles.logo}>COCKPIT STARTER</div>
      <ul className={styles.menu}>
        {menuItems.map((item) => (
          <li key={item.path}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                `${styles.link} ${isActive ? styles.linkActive : ''}`
              }
            >
              <span className={styles.icon}>{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}