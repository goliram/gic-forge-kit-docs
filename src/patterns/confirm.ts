import { Component, inject, signal } from '@angular/core';
import { GfkIcon } from '@gic-forge-kit/ngx';
import { GfkButton } from '@gic-forge-kit/ngx/button';
import { GFK_CARD } from '@gic-forge-kit/ngx/card';
import { GfkDialogService } from '@gic-forge-kit/ngx/dialog';
import { GfkEmptyState } from '@gic-forge-kit/ngx/empty-state';
import { GfkToastService } from '@gic-forge-kit/ngx/toast';

/** Pattern demo: confirm → act → toast with Undo → empty state when nothing is left. */
@Component({
  selector: 'pattern-confirm',
  imports: [GFK_CARD, GfkButton, GfkIcon, GfkEmptyState],
  template: `
    <gfk-card style="max-width: 560px">
      <gfk-card-header title="API keys" subtitle="Deleting a key breaks any integration using it" />
      @if (keys().length) {
        <ul class="gfk-card__body" style="list-style: none; margin: 0; display: flex; flex-direction: column; gap: 8px">
          @for (k of keys(); track k) {
            <li class="gfk-flex gfk-items-center gfk-justify-between gfk-border gfk-rounded gfk-px-3 gfk-py-2">
              <span><gfk-icon name="key" size="sm" class="gfk-text-muted" /> <code>{{ k }}</code></span>
              <button gfkButton variant="ghost" intent="danger" size="sm" (click)="remove(k)"><gfk-icon name="delete" size="sm" />Delete key</button>
            </li>
          }
        </ul>
      } @else {
        <gfk-empty-state title="No API keys" description="Create a key to connect an integration." icon="key">
          <button gfkButton gfkEmptyActions (click)="keys.set(initial)">Restore demo keys</button>
        </gfk-empty-state>
      }
    </gfk-card>
  `,
})
export class ConfirmPattern {
  private readonly dialog = inject(GfkDialogService);
  private readonly toast = inject(GfkToastService);
  protected readonly initial = ['prod-reporting-7f3a', 'staging-sync-19c2', 'ci-pipeline-0b88'];
  protected readonly keys = signal(this.initial);

  async remove(key: string): Promise<void> {
    const ok = await this.dialog.confirm({
      title: `Delete API key "${key}"?`,
      message: 'Integrations using this key stop working immediately. This cannot be undone after 10 seconds.',
      confirmText: 'Delete key',
      cancelText: 'Keep key',
      intent: 'danger',
    });
    if (!ok) return;
    const before = this.keys();
    this.keys.update((k) => k.filter((x) => x !== key));
    this.toast.show({ message: `Deleted ${key}`, intent: 'success', duration: 10000, action: { label: 'Undo', run: () => this.keys.set(before) } });
  }
}
