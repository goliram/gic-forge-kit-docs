import { Component, inject, signal } from '@angular/core';
import { GfkIcon } from '@gic-forge-kit/ngx';
import { GfkAvatar } from '@gic-forge-kit/ngx/avatar';
import { GfkButton } from '@gic-forge-kit/ngx/button';
import { GFK_DATA_TABLE, GfkColumn } from '@gic-forge-kit/ngx/data-table';
import { GfkDialogService } from '@gic-forge-kit/ngx/dialog';
import { GFK_LAYOUT } from '@gic-forge-kit/ngx/layout';
import { GFK_MENU } from '@gic-forge-kit/ngx/menu';
import { GfkToastService } from '@gic-forge-kit/ngx/toast';
import { ORDERS, Order, statusIntent } from '../shared/demo-data';

/** Pattern demo: list page = app shell + page header + data table + row menu + bulk action + confirm + toast with undo. */
@Component({
  selector: 'pattern-orders-page',
  imports: [GFK_LAYOUT, GFK_DATA_TABLE, GFK_MENU, GfkButton, GfkIcon, GfkAvatar],
  template: `
    <div style="height: 760px; overflow: auto; border: 1px solid var(--gfk-color-border); border-radius: 12px; transform: translateZ(0)">
      <gfk-shell>
        <gfk-app-bar>
          <a gfkAppBarBrand href="#">Trade Portal</a>
          <gfk-theme-toggle />
          <gfk-avatar name="Ada Lovelace" size="sm" />
        </gfk-app-bar>
        <gfk-nav-rail>
          <a gfkNavRailItem icon="dashboard" label="Dashboard" href="#"></a>
          <a gfkNavRailItem icon="receipt_long" label="Orders" href="#" active [badge]="pending()"></a>
          <a gfkNavRailItem icon="group" label="Customers" href="#"></a>
          <a gfkNavRailItem icon="bar_chart" label="Reports" href="#"></a>
        </gfk-nav-rail>
        <gfk-page-header title="Orders" subtitle="Manage orders across all regions">
          <gfk-breadcrumb [items]="[{ label: 'Sales', href: '#' }, { label: 'Orders' }]" />
          <button gfkButton><gfk-icon name="add" />New order</button>
        </gfk-page-header>
        <gfk-data-table
          title="All orders"
          [data]="orders()"
          [columns]="columns"
          filterable
          exportable
          rowClickable
          selectable="multiple"
          [(selection)]="selected"
          (rowClick)="toast.info('Open ' + $event.id)"
        >
          <button gfkButton gfkBulkActions size="sm" variant="outline" intent="danger" (click)="cancelSelected()">Cancel orders</button>
          <ng-template gfkRowActions let-row>
            <button gfkButton variant="ghost" intent="neutral" size="sm" iconOnly [attr.aria-label]="'Actions for ' + row.id" [gfkMenuTriggerFor]="menu"><gfk-icon name="more_vert" size="sm" /></button>
            <ng-template #menu>
              <div gfkMenu>
                <button gfkMenuItem (triggered)="toast.info('Open ' + row.id)"><gfk-icon name="visibility" />View</button>
                <button gfkMenuItem (triggered)="toast.success('Invoice sent')"><gfk-icon name="mail" />Send invoice</button>
                <div gfkMenuSeparator></div>
                <button gfkMenuItem intent="danger" (triggered)="cancel(row)"><gfk-icon name="cancel" />Cancel order</button>
              </div>
            </ng-template>
          </ng-template>
        </gfk-data-table>
      </gfk-shell>
    </div>
  `,
})
export class OrdersPagePattern {
  protected readonly toast = inject(GfkToastService);
  private readonly dialog = inject(GfkDialogService);
  protected readonly orders = signal(ORDERS);
  protected readonly pending = signal(ORDERS.filter((o) => o.status === 'Pending').length);
  protected selected: Order[] = [];
  protected readonly columns: GfkColumn<Order>[] = [
    { key: 'id', header: 'Order', sticky: true, mobile: 'subtitle' },
    { key: 'customer', header: 'Customer', mobile: 'title' },
    { key: 'country', header: 'Country', filter: 'select' },
    { key: 'status', header: 'Status', filter: 'select', badge: statusIntent },
    { key: 'total', header: 'Total', type: 'currency', currency: 'SGD', align: 'end', filter: 'none' },
    { key: 'placed', header: 'Placed', type: 'date', filter: 'none' },
  ];

  async cancel(order: Order): Promise<void> {
    if (!(await this.dialog.confirm({ title: `Cancel ${order.id}?`, message: 'The customer is notified and refunded.', confirmText: 'Cancel order', cancelText: 'Keep order', intent: 'danger' }))) return;
    this.orders.update((l) => l.map((o) => (o.id === order.id ? { ...o, status: 'Cancelled' } : o)));
    this.toast.show({ message: `${order.id} cancelled`, intent: 'success', action: { label: 'Undo', run: () => this.orders.update((l) => l.map((o) => (o.id === order.id ? order : o))) } });
  }

  async cancelSelected(): Promise<void> {
    const n = this.selected.length;
    if (!(await this.dialog.confirm({ title: `Cancel ${n} orders?`, confirmText: `Cancel ${n} orders`, intent: 'danger' }))) return;
    const ids = new Set(this.selected.map((o) => o.id));
    this.orders.update((l) => l.map((o) => (ids.has(o.id) ? { ...o, status: 'Cancelled' } : o)));
    this.selected = [];
    this.toast.success(`${n} orders cancelled`);
  }
}
