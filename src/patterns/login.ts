import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { GfkIcon } from '@gic-forge-kit/ngx';
import { GfkAlert } from '@gic-forge-kit/ngx/alert';
import { GfkButton } from '@gic-forge-kit/ngx/button';
import { GFK_CARD } from '@gic-forge-kit/ngx/card';
import { GFK_CHOICE } from '@gic-forge-kit/ngx/choice';
import { GFK_FORM_FIELD } from '@gic-forge-kit/ngx/form-field';

/** Pattern demo: sign-in. Use password "wrongpass" to see the error path. */
@Component({
  selector: 'pattern-login',
  imports: [ReactiveFormsModule, GFK_FORM_FIELD, GFK_CHOICE, GFK_CARD, GfkButton, GfkAlert, GfkIcon],
  template: `
    <div style="min-height: 560px; display: grid; place-items: center; padding: 24px; background: var(--gfk-color-bg)">
      <gfk-card variant="elevated" style="width: min(400px, 100%)">
        <form class="gfk-card__body gfk-form" [formGroup]="form" (ngSubmit)="submit()" novalidate aria-labelledby="login-title">
          <div>
            <div style="height: 4px; width: 40px; border-radius: 2px; background: var(--gfk-color-accent)" class="gfk-mb-4"></div>
            <h1 id="login-title" class="gfk-text-2xl">Sign in</h1>
            <p class="gfk-text-muted gfk-mt-1">Use your work account</p>
          </div>
          @if (error()) {
            <gfk-alert intent="danger" title="Sign-in failed">{{ error() }}</gfk-alert>
          }
          <gfk-form-field label="Work email">
            <gfk-icon gfkPrefix name="mail" size="sm" />
            <input gfkInput type="email" formControlName="email" autocomplete="username" />
          </gfk-form-field>
          <gfk-form-field label="Password">
            <gfk-icon gfkPrefix name="lock" size="sm" />
            <input gfkInput [type]="show() ? 'text' : 'password'" formControlName="password" autocomplete="current-password" />
            <button gfkSuffix gfkButton type="button" variant="ghost" intent="neutral" size="sm" iconOnly [attr.aria-label]="show() ? 'Hide password' : 'Show password'" (click)="show.set(!show())">
              <gfk-icon [name]="show() ? 'visibility_off' : 'visibility'" size="sm" />
            </button>
          </gfk-form-field>
          <div class="gfk-flex gfk-justify-between gfk-items-center">
            <gfk-checkbox formControlName="remember">Remember me</gfk-checkbox>
            <a href="#" class="gfk-text-sm">Forgot password?</a>
          </div>
          <button gfkButton type="submit" block size="lg" [loading]="busy()">Sign in</button>
          @if (done()) {
            <gfk-alert intent="success">Signed in as {{ form.value.email }}</gfk-alert>
          }
        </form>
      </gfk-card>
    </div>
  `,
})
export class LoginPattern {
  protected readonly form = inject(FormBuilder).nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
    remember: [true],
  });
  protected readonly show = signal(false);
  protected readonly busy = signal(false);
  protected readonly error = signal('');
  protected readonly done = signal(false);

  submit(): void {
    this.error.set('');
    this.done.set(false);
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      (document.querySelector('pattern-login [aria-invalid="true"]') as HTMLElement | null)?.focus();
      return;
    }
    this.busy.set(true);
    setTimeout(() => {
      this.busy.set(false);
      if (this.form.value.password === 'wrongpass') this.error.set('Email or password is incorrect.');
      else this.done.set(true);
    }, 800);
  }
}
