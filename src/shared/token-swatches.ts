import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { tokens } from '@gic-forge-kit/styles/tokens';
import { contrastRatio, readableTextColor } from '@gic-forge-kit/js-utils/color';

/** Renders swatches straight from the generated tokens, so the docs can never drift from the CSS. */
@Component({
  selector: 'docs-palette',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="docs-swatches">
      @for (s of swatches(); track s.name) {
        <div class="docs-swatch">
          <div class="docs-swatch__chip" [style.background]="s.hex" [style.color]="s.ink">{{ s.ratio }}</div>
          <div class="docs-swatch__meta"><strong>{{ s.name }}</strong><code>{{ s.hex }}</code></div>
        </div>
      }
    </div>
  `,
})
export class DocsPalette {
  readonly palette = input.required<string>();
  protected readonly swatches = computed(() =>
    Object.entries(tokens.palettes[this.palette()] ?? {}).map(([step, hex]) => {
      const ink = readableTextColor(hex);
      return { name: `${this.palette()}-${step}`, hex, ink, ratio: `${contrastRatio(ink, hex).toFixed(1)}:1` };
    }),
  );
}

@Component({
  selector: 'docs-intents',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="docs-swatches">
      @for (i of intents; track i) {
        <div class="docs-swatch">
          <div class="docs-swatch__chip" [style.background]="'var(--gfk-color-' + i + ')'" [style.color]="'var(--gfk-color-on-' + i + ')'">Aa</div>
          <div class="docs-swatch__meta">
            <strong>{{ i }}</strong>
            <code>--gfk-color-{{ i }}</code>
            <code>light {{ light(i) }} · dark {{ dark(i) }}</code>
          </div>
        </div>
      }
    </div>
  `,
})
export class DocsIntents {
  protected readonly intents = ['primary', 'secondary', 'success', 'warning', 'danger', 'info', 'neutral', 'accent', 'highlight'];
  protected light(i: string): string {
    return tokens.themes.light.vars[`color-${i}`] ?? '';
  }
  protected dark(i: string): string {
    return tokens.themes.dark.vars[`color-${i}`] ?? '';
  }
}

@Component({
  selector: 'docs-surfaces',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="docs-swatches">
      @for (s of surfaces; track s) {
        <div class="docs-swatch">
          <div class="docs-swatch__chip gfk-border" [style.background]="'var(--gfk-color-' + s + ')'"></div>
          <div class="docs-swatch__meta"><strong>{{ s }}</strong><code>--gfk-color-{{ s }}</code></div>
        </div>
      }
    </div>
  `,
})
export class DocsSurfaces {
  protected readonly surfaces = ['bg', 'surface', 'surface-raised', 'surface-sunken', 'text', 'text-muted', 'text-disabled', 'border', 'border-strong', 'focus-ring'];
}

@Component({
  selector: 'docs-type-scale',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="docs-stack">
      @for (s of sizes; track s.name) {
        <div class="gfk-flex gfk-items-center gfk-gap-4" style="border-bottom: 1px solid var(--gfk-color-border); padding-bottom: 8px">
          <code style="width: 180px" class="gfk-text-xs gfk-text-muted">--gfk-font-size-{{ s.name }} · {{ s.px }}px</code>
          <span [style.font-size]="'var(--gfk-font-size-' + s.name + ')'" [style.line-height]="'var(--gfk-line-height-' + s.name + ')'">The quick brown fox – Noto Sans</span>
        </div>
      }
    </div>
  `,
})
export class DocsTypeScale {
  protected readonly sizes = Object.keys(tokens.statics)
    .filter((k) => k.startsWith('font-size-') && k !== 'font-size-root-px')
    .map((k) => ({ name: k.replace('font-size-', ''), px: Math.round(parseFloat(tokens.statics[k]!) * 16) }));
}
