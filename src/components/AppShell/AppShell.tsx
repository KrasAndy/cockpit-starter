import { LayoutShell, ThemeProvider, useTheme } from '@krasandy/cockpit-ui';
import type { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

/**
 * AppShell — 包装 LayoutShell + 主题 + 边栏
 * 集成 cockpit-ui 的 LayoutShell (slot props)
 */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider defaultTheme="bigScreenTheme">
      <Inner>{children}</Inner>
    </ThemeProvider>
  );
}

function Inner({ children }: { children: ReactNode }) {
  const { theme, setTheme } = useTheme();
  return (
    <LayoutShell
      sidebar={<Sidebar />}
      header={<Header currentTheme={theme} onThemeChange={setTheme} />}
      sidebarWidth={240}
      headerHeight={56}
    >
      {children}
    </LayoutShell>
  );
}