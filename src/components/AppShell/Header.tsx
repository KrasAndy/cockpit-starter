import type { ThemeName } from '@krasandy/cockpit-ui';
import styles from './Header.module.css';

interface HeaderProps {
  currentTheme: ThemeName;
  onThemeChange: (theme: ThemeName) => void;
}

const themes: ThemeName[] = ['light', 'bigScreenTheme', 'brandColor'];

export function Header({ currentTheme, onThemeChange }: HeaderProps) {
  return (
    <div className={styles.header} data-testid="app-header">
      <div className={styles.title}>大庆油田 — 智能监查驾驶舱</div>
      <div className={styles.actions}>
        <select
          className={styles.themeSelect}
          value={currentTheme}
          onChange={(e) => onThemeChange(e.target.value as ThemeName)}
          data-testid="theme-select"
        >
          {themes.map((t) => (
            <option key={t} value={t}>
              {t === 'light' && '亮色'}
              {t === 'bigScreenTheme' && '暗色 cockpit'}
              {t === 'brandColor' && '品牌色'}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}