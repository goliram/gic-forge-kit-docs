import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'GIC Forge Kit',
    brandUrl: './',
    colorPrimary: '#CC0000',
    colorSecondary: '#097BB8',
    fontBase: '"Noto Sans", system-ui, sans-serif',
    appBg: '#F5F5F7',
    appContentBg: '#FFFFFF',
    appBorderColor: '#D2D2D7',
    appBorderRadius: 8,
    textColor: '#1D1D1F',
    barSelectedColor: '#097BB8',
  }),
  sidebar: { showRoots: true },
});
