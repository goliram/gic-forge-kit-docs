import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { passwordStrength } from '@gic-forge-kit/js-utils/validation';
import { GfkAlert } from '@gic-forge-kit/ngx/alert';
import { GfkButton } from '@gic-forge-kit/ngx/button';
import { GFK_CARD } from '@gic-forge-kit/ngx/card';
import { GFK_CHOICE } from '@gic-forge-kit/ngx/choice';
import { GFK_FORM_FIELD } from '@gic-forge-kit/ngx/form-field';
import { GfkProgress } from '@gic-forge-kit/ngx/progress';
import { GfkToastService } from '@gic-forge-kit/ngx/toast';

/** Pattern demo: create a record with validation summary, focus management and server error. */
@Component({
  selector: 'pattern-registration',
  imports: [ReactiveFormsModule, GFK_FORM_FIELD, GFK_CHOICE, GFK_CARD, GfkButton, GfkAlert, GfkProgress],
  template: `
    <gfk-card style="max-width: 720px">
      <gfk-card-header title="New customer" subtitle="All fields are required unless marked optional" />
      <form class="gfk-card__body gfk-form" [formGroup]="form" (ngSubmit)="submit()" novalidate>
        @if (summary()) {
          <gfk-alert intent="danger" title="There are {{ invalidCount() }} problems with this form" tabindex="-1" id="reg-summary">Fix the highlighted fields and submit again.</gfk-alert>
        }
        <div class="gfk-form__row">
          <gfk-form-field label="First name"><input gfkInput formControlName="first" autocomplete="given-name" /></gfk-form-field>
          <gfk-form-field label="Last name"><input gfkInput formControlName="last" autocomplete="family-name" /></gfk-form-field>
        </div>
        <gfk-form-field label="Email" [error]="serverError()"><input gfkInput type="email" formControlName="email" /></gfk-form-field>
        <gfk-form-field label="Password" hint="At least 8 characters with upper and lower case, a number and a symbol">
          <input gfkInput type="password" formControlName="password" autocomplete="new-password" />
        </gfk-form-field>
        <gfk-progress [value]="strength() * 25" [intent]="strength() >= 3 ? 'success' : strength() === 2 ? 'warning' : 'danger'" label="Password strength" />
        <div class="gfk-form__row">
          <gfk-form-field label="Country">
            <select gfkInput formControlName="country"><option value="">Choose…</option><option>Singapore</option><option>United Kingdom</option><option>India</option></select>
          </gfk-form-field>
          <gfk-form-field label="Phone (optional)"><input gfkInput type="tel" formControlName="phone" /></gfk-form-field>
        </div>
        <gfk-radio-group label="Account type" formControlName="type" orientation="horizontal">
          <gfk-radio value="individual">Individual</gfk-radio>
          <gfk-radio value="business">Business</gfk-radio>
        </gfk-radio-group>
        <gfk-checkbox formControlName="terms" [invalid]="form.controls.terms.touched && form.controls.terms.invalid">I agree to the terms of service</gfk-checkbox>
        <div class="gfk-form__actions">
          <button gfkButton type="button" variant="outline" intent="neutral" (click)="reset()">Cancel</button>
          <button gfkButton type="submit" [loading]="busy()">Create customer</button>
        </div>
      </form>
    </gfk-card>
  `,
})
export class RegistrationPattern {
  private readonly toast = inject(GfkToastService);
  protected readonly form = inject(FormBuilder).nonNullable.group({
    first: ['', Validators.required],
    last: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
    country: ['', Validators.required],
    phone: [''],
    type: ['individual'],
    terms: [false, Validators.requiredTrue],
  });
  protected readonly summary = signal(false);
  protected readonly busy = signal(false);
  protected readonly serverError = signal<string | null>(null);
  protected readonly strength = signal(0);
  protected readonly invalidCount = signal(0);

  constructor() {
    this.form.controls.password.valueChanges.subscribe((v) => this.strength.set(passwordStrength(v)));
    this.form.controls.email.valueChanges.subscribe(() => this.serverError.set(null));
  }

  submit(): void {
    this.form.markAllAsTouched();
    this.invalidCount.set(Object.values(this.form.controls).filter((c) => c.invalid).length);
    this.summary.set(this.form.invalid);
    if (this.form.invalid) {
      setTimeout(() => document.getElementById('reg-summary')?.focus());
      return;
    }
    this.busy.set(true);
    setTimeout(() => {
      this.busy.set(false);
      if (this.form.value.email?.startsWith('taken')) {
        this.serverError.set('An account with this email already exists');
        return;
      }
      this.toast.success(`${this.form.value.first} ${this.form.value.last} created`);
      this.reset();
    }, 900);
  }

  reset(): void {
    this.form.reset();
    this.summary.set(false);
    this.serverError.set(null);
  }
}
