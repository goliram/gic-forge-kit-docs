import { Component, inject } from '@angular/core';
import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { GfkIcon } from '@gic-forge-kit/ngx';
import { GfkButton } from '@gic-forge-kit/ngx/button';
import { GFK_DIALOG, GfkDialogService } from '@gic-forge-kit/ngx/dialog';
import { GFK_MENU } from '@gic-forge-kit/ngx/menu';
import { GfkToastService } from '@gic-forge-kit/ngx/toast';
import { GfkTooltip } from '@gic-forge-kit/ngx/tooltip';

@Component({
  selector: 'docs-edit-dialog',
  imports: [GFK_DIALOG, GfkButton],
  template: `
    <gfk-dialog-header>Edit profile</gfk-dialog-header>
    <gfk-dialog-body><p>Any component can be a dialog. Focus is trapped, Escape closes it, focus returns to the trigger. On mobile it becomes a bottom sheet.</p></gfk-dialog-body>
    <gfk-dialog-footer>
      <button gfkButton variant="outline" intent="neutral" [gfkDialogClose]="false">Cancel</button>
      <button gfkButton [gfkDialogClose]="true">Save</button>
    </gfk-dialog-footer>
  `,
})
class EditDialog {}

@Component({
  selector: 'docs-overlay-demo',
  imports: [GfkButton, GfkIcon],
  template: `<div class="docs-row">
    <button gfkButton (click)="open()">Open dialog</button>
    <button gfkButton variant="outline" intent="danger" (click)="confirm()">Delete invoice…</button>
    <button gfkButton variant="soft" intent="success" (click)="toast.success('Invoice saved')">Success toast</button>
    <button gfkButton variant="soft" intent="danger" (click)="toast.error('Could not reach the server', 'Network error')">Error toast</button>
    <button gfkButton variant="soft" intent="neutral" (click)="undo()">Toast with action</button>
  </div>`,
})
class OverlayDemo {
  private readonly dialog = inject(GfkDialogService);
  protected readonly toast = inject(GfkToastService);
  open(): void {
    this.dialog.open(EditDialog, { size: 'md' }).closed.subscribe((r) => this.toast.info(`Dialog closed: ${r}`));
  }
  async confirm(): Promise<void> {
    const ok = await this.dialog.confirm({ title: 'Delete invoice INV-0042?', message: 'This cannot be undone.', confirmText: 'Delete invoice', intent: 'danger' });
    this.toast.show({ message: ok ? 'Invoice deleted' : 'Kept', intent: ok ? 'success' : 'neutral' });
  }
  undo(): void {
    this.toast.show({ message: 'Order archived', action: { label: 'Undo', run: () => this.toast.info('Restored') } });
  }
}

export default {
  title: 'Components/Overlays',
  decorators: [moduleMetadata({ imports: [OverlayDemo, GFK_MENU, GfkTooltip, GfkButton, GfkIcon] })],
  parameters: {
    docs: {
      description: {
        component: `Built on Angular CDK (focus trap, Escape, focus restore, positioning).

- **Dialog** – \`inject(GfkDialogService).open(Component, { data, size })\`; \`confirm({ title, confirmText, intent })\` returns \`Promise<boolean>\`. Bottom sheet on mobile.
- **Toast** – \`inject(GfkToastService).success('Saved')\`; errors stay until dismissed; optional action (Undo).
- **Menu** – \`[gfkMenuTriggerFor]\` + \`<div gfkMenu>\` + \`gfkMenuItem\`; arrow keys and typeahead.
- **Tooltip** – \`gfkTooltip="text"\` on hover and keyboard focus. Never put essential information only in a tooltip.

Add \`@angular/cdk/overlay-prebuilt.css\` to your app styles.`,
      },
    },
  },
} satisfies Meta;
type Story = StoryObj;

export const DialogsAndToasts: Story = { render: () => ({ template: '<docs-overlay-demo />' }) };

export const Menu: Story = {
  render: () => ({
    template: `<button gfkButton variant="outline" intent="neutral" [gfkMenuTriggerFor]="m">Actions<gfk-icon gfkIconEnd name="expand_more" size="sm" /></button>
    <ng-template #m><div gfkMenu>
      <div gfkMenuLabel>Order</div>
      <button gfkMenuItem><gfk-icon name="visibility" />View</button>
      <button gfkMenuItem><gfk-icon name="edit" />Edit</button>
      <button gfkMenuItem disabled><gfk-icon name="content_copy" />Duplicate</button>
      <div gfkMenuSeparator></div>
      <button gfkMenuItem intent="danger"><gfk-icon name="delete" />Delete</button>
    </div></ng-template>`,
  }),
};

export const Tooltip: Story = {
  render: () => ({
    template: `<div class="docs-row" style="padding: 40px">
      <button gfkButton variant="ghost" intent="neutral" iconOnly aria-label="Refresh" gfkTooltip="Refresh data"><gfk-icon name="refresh" /></button>
      <button gfkButton variant="outline" gfkTooltip="Opens in a new tab" gfkTooltipPosition="bottom">Bottom</button>
      <button gfkButton disabled gfkTooltip="You need approver rights">Why disabled?</button>
    </div>`,
  }),
};
