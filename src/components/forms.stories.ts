import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { GfkIcon } from '@gic-forge-kit/ngx';
import { GfkButton } from '@gic-forge-kit/ngx/button';
import { GFK_CHOICE } from '@gic-forge-kit/ngx/choice';
import { GFK_FORM_FIELD } from '@gic-forge-kit/ngx/form-field';

export default {
  title: 'Components/Form controls',
  decorators: [moduleMetadata({ imports: [ReactiveFormsModule, GFK_FORM_FIELD, GFK_CHOICE, GfkIcon, GfkButton] })],
  parameters: {
    docs: {
      description: {
        component: `**\`gfk-form-field\`** wraps one native control (\`input[gfkInput]\`, \`textarea[gfkInput]\`, \`select[gfkInput]\`) and wires label, hint, error, \`aria-describedby\`, \`aria-invalid\` and the required marker. Works with reactive forms, \`ngModel\` and signal forms.

- Errors appear **after the field is touched** (or the form is submitted with \`markAllAsTouched()\`).
- Messages come from validators; change them app-wide with \`provideGfkErrorMessages({ required: (_e, label) => \\\`\${label} please\\\` })\`.
- Server errors: \`<gfk-form-field [error]="serverError()">\`.
- **Checkbox / Switch / Radio group** implement \`ControlValueAccessor\`; radio groups render as \`fieldset\` + \`legend\`.`,
      },
    },
  },
} satisfies Meta;
type Story = StoryObj;

export const TextFields: Story = {
  render: () => ({
    props: {
      name: new FormControl('', Validators.required),
      email: new FormControl('ada@', [Validators.required, Validators.email]),
      amount: new FormControl(1200),
      search: new FormControl(''),
    },
    template: `<div class="docs-stack" style="max-width: 420px">
      <gfk-form-field label="Full name" hint="As on your ID"><input gfkInput [formControl]="name" /></gfk-form-field>
      <gfk-form-field label="Email"><gfk-icon gfkPrefix name="mail" size="sm" /><input gfkInput type="email" [formControl]="email" (focus)="email.markAsTouched()" /></gfk-form-field>
      <gfk-form-field label="Amount" hint="SGD"><span gfkPrefix>$</span><input gfkInput type="number" [formControl]="amount" /></gfk-form-field>
      <gfk-form-field label="Search"><gfk-icon gfkPrefix name="search" size="sm" /><input gfkInput type="search" [formControl]="search" placeholder="Orders, customers…" /></gfk-form-field>
      <gfk-form-field label="Notes"><textarea gfkInput rows="3"></textarea></gfk-form-field>
      <gfk-form-field label="Server-side error" error="This account number is already registered"><input gfkInput value="12345" /></gfk-form-field>
      <gfk-form-field label="Disabled"><input gfkInput disabled value="Read only value" /></gfk-form-field>
    </div>`,
  }),
};

export const Select: Story = {
  render: () => ({
    template: `<div class="docs-stack" style="max-width: 320px">
      <gfk-form-field label="Country"><select gfkInput><option>Singapore</option><option>United Kingdom</option><option>Japan</option></select></gfk-form-field>
      <gfk-form-field label="Small"><select gfkInput size="sm"><option>10 rows</option><option>25 rows</option></select></gfk-form-field>
    </div>`,
  }),
};

export const Choices: Story = {
  render: () => ({
    props: { plan: new FormControl('standard'), terms: new FormControl(false), alerts: new FormControl(true) },
    template: `<div class="docs-stack">
      <gfk-radio-group label="Plan" [formControl]="plan">
        <gfk-radio value="standard">Standard</gfk-radio>
        <gfk-radio value="premium" description="Priority support, 24/7">Premium</gfk-radio>
        <gfk-radio value="enterprise" disabled>Enterprise (contact sales)</gfk-radio>
      </gfk-radio-group>
      <gfk-radio-group label="Horizontal" orientation="horizontal"><gfk-radio value="a">Day</gfk-radio><gfk-radio value="b">Week</gfk-radio><gfk-radio value="c">Month</gfk-radio></gfk-radio-group>
      <gfk-checkbox [formControl]="terms" description="Required to continue">I accept the terms</gfk-checkbox>
      <gfk-checkbox [indeterminate]="true">Select all (indeterminate)</gfk-checkbox>
      <gfk-switch [formControl]="alerts" description="Applies immediately">Email alerts</gfk-switch>
      <p class="gfk-text-sm gfk-text-muted">Values: plan={{ plan.value }}, terms={{ terms.value }}, alerts={{ alerts.value }}</p>
    </div>`,
  }),
};
