import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { DocsIntents, DocsPalette, DocsSurfaces, DocsTypeScale } from '../shared/token-swatches';

const meta: Meta = {
  title: 'Foundations/Token previews',
  decorators: [moduleMetadata({ imports: [DocsPalette, DocsIntents, DocsSurfaces, DocsTypeScale] })],
  tags: ['!autodocs'],
  parameters: { a11y: { test: 'off' } },
};
export default meta;
type Story = StoryObj;

export const Intents: Story = { render: () => ({ template: '<docs-intents />' }) };
export const Surfaces: Story = { render: () => ({ template: '<docs-surfaces />' }) };
export const Palettes: Story = {
  render: () => ({
    template: `<div class="docs-stack">
      @for (p of ['blue', 'red', 'slate', 'gray', 'green', 'amber', 'crimson', 'teal', 'violet']; track p) {
        <div><h4 class="gfk-mb-2">{{ p }}</h4><docs-palette [palette]="p" /></div>
      }
    </div>`,
  }),
};
export const TypeScale: Story = { render: () => ({ template: '<docs-type-scale />' }) };
export const SpacingAndShape: Story = {
  render: () => ({
    template: `<div class="docs-stack">
      <div class="docs-row">
        @for (s of ['1','2','3','4','5','6','8','10','12','16']; track s) {
          <div class="gfk-flex gfk-flex-col gfk-items-center gfk-gap-1">
            <div [style.width]="'var(--gfk-space-' + s + ')'" [style.height]="'var(--gfk-space-' + s + ')'" style="background: var(--gfk-color-primary); border-radius: 2px"></div>
            <code class="gfk-text-xs">space-{{ s }}</code>
          </div>
        }
      </div>
      <div class="docs-row">
        @for (r of ['sm','md','lg','xl','full']; track r) {
          <div class="gfk-flex gfk-flex-col gfk-items-center gfk-gap-1">
            <div [style.border-radius]="'var(--gfk-radius-' + r + ')'" style="width: 72px; height: 72px; background: var(--gfk-color-primary-subtle); border: 1px solid var(--gfk-color-primary-border)"></div>
            <code class="gfk-text-xs">radius-{{ r }}</code>
          </div>
        }
      </div>
      <div class="docs-row">
        @for (s of ['xs','sm','md','lg','xl']; track s) {
          <div [style.box-shadow]="'var(--gfk-shadow-' + s + ')'" style="width: 120px; height: 72px; background: var(--gfk-color-surface); border-radius: var(--gfk-radius-lg); display: grid; place-items: center"><code class="gfk-text-xs">shadow-{{ s }}</code></div>
        }
      </div>
    </div>`,
  }),
};
