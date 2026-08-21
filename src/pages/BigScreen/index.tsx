import { ResponsiveGrid, GridCell } from '@krasandy/cockpit-ui';
import styles from './BigScreen.module.css';

/**
 * BigScreenTemplate — 暗色驾驶舱大屏
 * 演示:cockpit 风格 KPI + chart 网格
 */
export function BigScreenTemplate() {
  return (
    <div className={styles.page}>
      <ResponsiveGrid preset="bigScreen" gap={8}>
        <GridCell x={1} y={1} w={8} h={1}>
          <div className={styles.kpiRow}>
            <KPI label="设备总数" value="142" trend="+5%" />
            <KPI label="在线率" value="96.5%" trend="+0.3%" />
            <KPI label="今日告警" value="12" trend="-8" />
            <KPI label="处理中工单" value="7" trend="0" />
          </div>
        </GridCell>
        <GridCell x={1} y={2} w={3} h={2}>
          <Panel title="场景分布" />
        </GridCell>
        <GridCell x={4} y={2} w={2} h={2}>
          <Panel title="告警趋势" />
        </GridCell>
        <GridCell x={6} y={2} w={3} h={2}>
          <Panel title="设备健康度" />
        </GridCell>
        <GridCell x={1} y={4} w={8} h={3}>
          <Panel title="综合态势" tall />
        </GridCell>
      </ResponsiveGrid>
    </div>
  );
}

function KPI({ label, value, trend }: { label: string; value: string; trend: string }) {
  return (
    <div className={styles.kpi}>
      <div className={styles.kpiLabel}>{label}</div>
      <div className={styles.kpiValue}>{value}</div>
      <div className={styles.kpiTrend}>{trend}</div>
    </div>
  );
}

function Panel({ title, tall }: { title: string; tall?: boolean }) {
  return (
    <div className={tall ? styles.tallPanel : styles.panel}>
      <h3 className={styles.title}>{title}</h3>
      <div className={styles.placeholder}>(图表占位)</div>
    </div>
  );
}