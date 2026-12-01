import { Component, signal } from '@angular/core';
import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { GfkIcon } from '@gic-forge-kit/ngx';
import { GfkBadge } from '@gic-forge-kit/ngx/badge';
import { GfkButton } from '@gic-forge-kit/ngx/button';
import { GFK_DATA_TABLE, GfkColumn, GfkTableQuery, filterRows, pageRows, searchRows, sortRows } from '@gic-forge-kit/ngx/data-table';
import { GFK_MENU } from '@gic-forge-kit/ngx/menu';
import { CurrencyPipe } from '@angular/common';
import { ORDERS, Order, statusIntent } from '../shared/demo-data';

const columns: GfkColumn<Order>[] = [
  { key: 'id', header: 'Order', sticky: true, mobile: 'subtitle', width: '120px' },
  { key: 'customer', header: 'Customer', mobile: 'title', minWidth: '180px' },
  { key: 'country', header: 'Country', filter: 'select' },
  { key: 'status', header: 'Status', filter: 'select', badge: statusIntent },
  { key: 'items', header: 'Items', type: 'number', align: 'end', filter: 'none', hidden: true },
  { key: 'total', header: 'Total', type: 'currency', currency: 'SGD', align: 'end', filter: 'none' },
  { key: 'placed', header: 'Placed', type: 'datetime', filter: 'none' },
];

/** Fake API: filters/sorts/pages on the "server" with latency. */
@Component({
  selector: 'docs-server-table',
  imports: [GFK_DATA_TABLE],
  template: `
    <gfk-data-table title="Server-side orders" subtitle="Each change emits (query); the parent fetches one page" [data]="rows()" [columns]="cols" [total]="total()" [loading]="loading()" serverSide filterable (query)="load($event)" />
    <pre class="gfk-text-xs gfk-mt-3 gfk-text-muted">last query: {{ last() }}</pre>
  `,
})
class ServerTable {
  protected readonly cols = columns;
  protected readonly rows = signal<Order[]>([]);
  protected readonly total = signal(0);
  protected readonly loading = signal(false);
  protected readonly last = signal('');
  private timer?: ReturnType<typeof setTimeout>;
  load(q: GfkTableQuery): void {
    this.last.set(JSON.stringify(q));
    this.loading.set(true);
    clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      const matched = sortRows(filterRows(searchRows(ORDERS, q.search, columns), q.filters, columns), q.sort, columns);
      this.total.set(matched.length);
      this.rows.set(pageRows(matched, q.pageIndex, q.pageSize));
      this.loading.set(false);
    }, 500);
  }
}

const meta: Meta = {
  title: 'Components/Data table',
  decorators: [moduleMetadata({ imports: [GFK_DATA_TABLE, GFK_MENU, GfkButton, GfkIcon, GfkBadge, ServerTable, CurrencyPipe] })],
  tags: ['!autodocs'],
};
export default meta;
type Story = StoryObj;

export const Basic: Story = {
  render: () => ({ props: { data: ORDERS, columns }, template: `<gfk-data-table title="Orders" [data]="data" [columns]="columns" />` }),
};

export const AllFeatures: Story = {
  render: () => ({
    props: { data: ORDERS, columns, selection: [] as Order[], clicked: '' },
    template: `
<gfk-data-table title="Orders" subtitle="Search · sort · column filters · selection · column menu · export · row actions"
  [data]="data" [columns]="columns" filterable exportable refreshable rowClickable selectable="multiple"
  [(selection)]="selection" (rowClick)="clicked = $event.id">
  <button gfkButton gfkTableActions size="md"><gfk-icon name="add" />New order</button>
  <button gfkButton gfkBulkActions size="sm" variant="outline" intent="danger">Cancel {{ selection.length }}</button>
  <ng-template gfkCell="customer" let-row>
    <div class="gfk-font-medium">{{ row.customer }}</div><div class="gfk-text-xs gfk-text-muted">{{ row.email }}</div>
  </ng-template>
  <ng-template gfkRowActions let-row>
    <button gfkButton variant="ghost" intent="neutral" size="sm" iconOnly [attr.aria-label]="'Actions for ' + row.id" [gfkMenuTriggerFor]="menu"><gfk-icon name="more_vert" size="sm" /></button>
    <ng-template #menu><div gfkMenu><button gfkMenuItem>View</button><button gfkMenuItem>Edit</button><div gfkMenuSeparator></div><button gfkMenuItem intent="danger">Cancel</button></div></ng-template>
  </ng-template>
</gfk-data-table>
<p class="gfk-text-sm gfk-text-muted gfk-mt-3">Selected: {{ selection.length }} · Last row clicked: {{ clicked || '—' }}</p>`,
  }),
};

export const CustomCells: Story = {
  render: () => ({
    props: { data: ORDERS.slice(0, 12), columns, intent: statusIntent },
    template: `
<gfk-data-table title="Custom cell templates" [data]="data" [columns]="columns" [paginated]="false" [searchable]="false" [columnToggle]="false">
  <ng-template gfkCell="status" let-value="value"><gfk-badge [intent]="intent(value)" variant="solid">{{ value }}</gfk-badge></ng-template>
  <ng-template gfkCell="total" let-row let-value="value"><span [class.gfk-font-semibold]="value > 3000">{{ value | currency: 'SGD' }}</span></ng-template>
</gfk-data-table>`,
  }),
};

export const ServerSide: Story = { render: () => ({ template: '<docs-server-table />' }) };

export const MobileCards: Story = {
  render: () => ({ props: { data: ORDERS, columns }, template: `<gfk-data-table title="Orders" [data]="data" [columns]="columns" selectable="multiple" [mobileBreakpoint]="10000" />` }),
  parameters: { docs: { description: { story: 'Forced into card view here with `[mobileBreakpoint]="10000"`. Normally cards appear automatically below the configured mobile breakpoint (768px).' } } },
};

export const LoadingAndEmpty: Story = {
  render: () => ({
    props: { columns, empty: [] as Order[] },
    template: `<div class="docs-stack">
      <gfk-data-table title="Loading" [data]="empty" [columns]="columns" loading [paginated]="false" />
      <gfk-data-table title="Empty" [data]="empty" [columns]="columns" />
    </div>`,
  }),
};

export const CompactStripedScroll: Story = {
  render: () => ({
    props: { data: ORDERS, columns },
    template: `<gfk-data-table title="Compact · striped · max height 360px" [data]="data" [columns]="columns" density="compact" striped maxHeight="360px" [pageSizeOptions]="[25, 50, 100]" [pageSize]="50" />`,
  }),
};
