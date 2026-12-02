import { Component, computed, signal } from '@angular/core';
import type { Meta, StoryObj } from '@storybook/angular';
import { contrastRatio, meetsWcag } from '@gic-forge-kit/js-utils/color';
import { formatCurrency, formatDate, formatFileSize, formatNumber, formatRelativeTime } from '@gic-forge-kit/js-utils/format';
import { initials, slugify, titleCase, truncate } from '@gic-forge-kit/js-utils/string';
import { isEmail, passwordStrength } from '@gic-forge-kit/js-utils/validation';
import { GfkBadge } from '@gic-forge-kit/ngx/badge';
import { GFK_FORM_FIELD } from '@gic-forge-kit/ngx/form-field';

@Component({
  selector: 'docs-contrast',
  imports: [GFK_FORM_FIELD, GfkBadge],
  template: `
    <div class="gfk-form__row" style="max-width: 520px">
      <gfk-form-field label="Text colour"><input gfkInput [value]="fg()" (input)="fg.set($any($event.target).value)" /></gfk-form-field>
      <gfk-form-field label="Background"><input gfkInput [value]="bg()" (input)="bg.set($any($event.target).value)" /></gfk-form-field>
    </div>
    <div class="gfk-mt-3 gfk-p-4 gfk-rounded-lg" [style.background]="bg()" [style.color]="fg()" style="max-width: 520px">The quick brown fox jumps over the lazy dog</div>
    <div class="docs-row gfk-mt-3">
      <strong>{{ ratio() }}</strong>
      <gfk-badge [intent]="aa() ? 'success' : 'danger'">AA {{ aa() ? 'pass' : 'fail' }}</gfk-badge>
      <gfk-badge [intent]="aaa() ? 'success' : 'danger'">AAA {{ aaa() ? 'pass' : 'fail' }}</gfk-badge>
    </div>
  `,
})
class ContrastDemo {
  protected readonly fg = signal('#097BB8');
  protected readonly bg = signal('#FFFFFF');
  private safe(fn: () => string | boolean): string | boolean {
    try {
      return fn();
    } catch {
      return 'invalid colour';
    }
  }
  protected readonly ratio = computed(() => this.safe(() => `${contrastRatio(this.fg(), this.bg()).toFixed(2)} : 1`));
  protected readonly aa = computed(() => this.safe(() => meetsWcag(this.fg(), this.bg())) === true);
  protected readonly aaa = computed(() => this.safe(() => meetsWcag(this.fg(), this.bg(), 'AAA')) === true);
}

@Component({
  selector: 'docs-formatters',
  imports: [GFK_FORM_FIELD],
  template: `
    <gfk-form-field label="Locale" style="max-width: 200px"><select gfkInput (change)="locale.set($any($event.target).value)">@for (l of locales; track l) { <option>{{ l }}</option> }</select></gfk-form-field>
    <table class="gfk-table gfk-mt-3" style="max-width: 720px">
      <tbody>
        @for (r of rows(); track r[0]) { <tr><td><code>{{ r[0] }}</code></td><td>{{ r[1] }}</td></tr> }
      </tbody>
    </table>
  `,
})
class FormatDemo {
  protected readonly locales = ['en-SG', 'en-GB', 'en-US', 'de-DE', 'ja-JP', 'hi-IN'];
  protected readonly locale = signal('en-SG');
  protected readonly rows = computed(() => {
    const l = this.locale();
    const now = new Date(2026, 11, 1, 9, 30);
    return [
      ['formatNumber(1234567.891)', formatNumber(1234567.891, {}, l)],
      ["formatCurrency(1299.5, 'SGD')", formatCurrency(1299.5, 'SGD', {}, l)],
      ["formatDate(date, { dateStyle: 'full' })", formatDate(now, { dateStyle: 'full' }, l)],
      ['formatRelativeTime(3 hours ago)', formatRelativeTime(now.getTime() - 3 * 3600_000, now, l)],
      ['formatFileSize(5_300_000)', formatFileSize(5_300_000, l)],
      ["slugify('Trade Portal – UAT')", slugify('Trade Portal – UAT')],
      ["titleCase('trade-portal')", titleCase('trade-portal')],
      ["truncate('Hello world', 8)", truncate('Hello world', 8)],
      ["initials('Ada Lovelace')", initials('Ada Lovelace')],
      ["isEmail('ada@example.com')", String(isEmail('ada@example.com'))],
      ["passwordStrength('Abcdef12!')", String(passwordStrength('Abcdef12!'))],
    ];
  });
}

const meta: Meta = { title: 'Utilities (js-utils)/Live demos', tags: ['!autodocs'] };
export default meta;
type Story = StoryObj;

export const ContrastChecker: Story = { render: () => ({ template: '<docs-contrast />', moduleMetadata: { imports: [ContrastDemo] } }) };
export const Formatting: Story = { render: () => ({ template: '<docs-formatters />', moduleMetadata: { imports: [FormatDemo] } }) };
