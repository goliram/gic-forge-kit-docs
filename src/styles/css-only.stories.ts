import type { Meta, StoryObj } from '@storybook/angular';

const meta: Meta = { title: 'Styles (CSS)/Plain HTML examples', tags: ['!autodocs'] };
export default meta;
type Story = StoryObj;

export const Buttons: Story = {
  render: () => ({
    template: `
<div class="docs-row">
  <button class="gfk-btn gfk-btn--solid gfk-btn--primary gfk-btn--md">Save</button>
  <button class="gfk-btn gfk-btn--outline gfk-btn--neutral gfk-btn--md">Cancel</button>
  <button class="gfk-btn gfk-btn--soft gfk-btn--success gfk-btn--sm">Approve</button>
  <button class="gfk-btn gfk-btn--ghost gfk-btn--danger gfk-btn--md">Delete</button>
  <a class="gfk-btn gfk-btn--link gfk-btn--primary" href="#">Learn more</a>
  <button class="gfk-btn gfk-btn--solid gfk-btn--primary gfk-btn--md" aria-disabled="true">Disabled</button>
</div>`,
  }),
};

export const Form: Story = {
  render: () => ({
    template: `
<form class="gfk-form" style="max-width: 420px" onsubmit="return false">
  <div class="gfk-field">
    <label class="gfk-field__label" for="css-email">Email <span class="gfk-field__required" aria-hidden="true">*</span></label>
    <input class="gfk-input" id="css-email" type="email" aria-describedby="css-email-hint" required />
    <div class="gfk-field__hint" id="css-email-hint">We never share it.</div>
  </div>
  <div class="gfk-field">
    <label class="gfk-field__label" for="css-role">Role</label>
    <span class="gfk-select"><select class="gfk-input" id="css-role"><option>Viewer</option><option>Editor</option></select></span>
  </div>
  <div class="gfk-field">
    <label class="gfk-field__label" for="css-name">Name</label>
    <input class="gfk-input" id="css-name" aria-invalid="true" aria-describedby="css-name-err" />
    <div class="gfk-field__error" id="css-name-err">Name is required</div>
  </div>
  <label class="gfk-checkbox"><input type="checkbox" class="gfk-checkbox__input" checked /> <span>Remember me</span></label>
  <label class="gfk-switch"><input type="checkbox" role="switch" class="gfk-switch__input" /> <span>Email alerts</span></label>
  <div class="gfk-form__actions"><button class="gfk-btn gfk-btn--solid gfk-btn--primary gfk-btn--md">Sign in</button></div>
</form>`,
  }),
};

export const Table: Story = {
  render: () => ({
    template: `
<div class="gfk-table-wrap">
  <table class="gfk-table">
    <thead><tr><th scope="col">Invoice</th><th scope="col">Customer</th><th scope="col" class="gfk-table__num">Amount</th><th scope="col">Status</th></tr></thead>
    <tbody>
      <tr><td>INV-001</td><td>Ada Lovelace</td><td class="gfk-table__num">$1,200.00</td><td><span class="gfk-badge gfk-badge--success gfk-badge--dot">Paid</span></td></tr>
      <tr><td>INV-002</td><td>Grace Hopper</td><td class="gfk-table__num">$50.00</td><td><span class="gfk-badge gfk-badge--warning gfk-badge--dot">Pending</span></td></tr>
    </tbody>
  </table>
</div>`,
  }),
};

export const Feedback: Story = {
  render: () => ({
    template: `
<div class="docs-stack">
  <div class="gfk-alert gfk-alert--success" role="status"><div class="gfk-alert__content"><div class="gfk-alert__title">Saved</div>Your changes are live.</div></div>
  <div class="gfk-alert gfk-alert--danger" role="alert"><div class="gfk-alert__content"><div class="gfk-alert__title">Error</div>The card was declined.</div></div>
  <div class="gfk-progress" role="progressbar" aria-label="Upload" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100" style="--gfk-progress: 60%"><div class="gfk-progress__bar"></div></div>
  <div class="gfk-card"><div class="gfk-card__header"><h3 class="gfk-card__title">Card</h3></div><div class="gfk-card__body">Any content.</div></div>
</div>`,
  }),
};
