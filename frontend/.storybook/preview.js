import { ThemeProvider } from 'styled-components';
import { GlobalStyles } from '../src/styles/global-styles';
import { theme } from '../src/styles/theme';

/** @type {import('@storybook/nextjs').Preview} */
const preview = {
  parameters: {
    backgrounds: {
      options: {
        light: { name: 'light', value: theme.colors.white },
        dark: { name: 'dark', value: theme.colors.dark },
      },
    },
  },
  initialGlobals: {
    backgrounds: { value: 'light' },
  },
  decorators: [
    (Story) => (
      <ThemeProvider theme={theme}>
        <Story />
        <GlobalStyles />
      </ThemeProvider>
    ),
  ],
};

export default preview;
