import type { Preview } from '@storybook/react';
import { ThemeProvider } from '@krasandy/cockpit-ui';
import '@krasandy/cockpit-ui/styles.css';

const preview: Preview = {
  parameters: {
    backgrounds: {
      default: 'dark',
      values: [
        { name: 'dark', value: '#0a0e1a' },
        { name: 'light', value: '#f5f7fa' },
      ],
    },
  },
  decorators: [
    (Story, ctx) => {
      const theme = (ctx.globals as { theme?: 'light' | 'bigScreenTheme' }).theme ?? 'bigScreenTheme';
      return (
        <ThemeProvider defaultTheme={theme}>
          <div style={{ padding: 16, minHeight: 200 }}>
            <Story />
          </div>
        </ThemeProvider>
      );
    },
  ],
  globalTypes: {
    theme: {
      name: 'theme',
      description: '主题切换',
      defaultValue: 'bigScreenTheme',
      toolbar: {
        icon: 'paintbrush',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'bigScreenTheme', title: 'Cockpit Dark' },
        ],
      },
    },
  },
};

export default preview;