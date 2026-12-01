import { provideZonelessChangeDetection } from '@angular/core';
import { applicationConfig, type Preview } from '@storybook/angular';
import { withThemeByDataAttribute } from '@storybook/addon-themes';
import { provideGfk, provideGfkIcons, withMaterialSymbols } from '@gic-forge-kit/ngx';

const preview: Preview = {
  decorators: [
    applicationConfig({
      providers: [provideZonelessChangeDetection(), provideGfk({ theme: 'light', persistTheme: false }), provideGfkIcons(withMaterialSymbols())],
    }),
    withThemeByDataAttribute({
      themes: { Light: 'light', Dark: 'dark' },
      defaultTheme: 'Light',
      attributeName: 'data-gfk-theme',
    }),
  ],
  parameters: {
    layout: 'padded',
    controls: { expanded: true, matchers: { color: /(background|color)$/i } },
    a11y: { test: 'error' },
    options: {
      storySort: {
        order: ['Introduction', 'Getting started', 'Foundations', 'Styles (CSS)', 'Components', ['Data table', '*'], 'Patterns', 'Utilities (js-utils)', '*'],
      },
    },
    viewport: {
      options: {
        mobile: { name: 'Mobile 390', styles: { width: '390px', height: '844px' } },
        tablet: { name: 'Tablet 820', styles: { width: '820px', height: '1180px' } },
        desktop: { name: 'Desktop 1440', styles: { width: '1440px', height: '900px' } },
      },
    },
  },
  tags: ['autodocs'],
};

export default preview;
