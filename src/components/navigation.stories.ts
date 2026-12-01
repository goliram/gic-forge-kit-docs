import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { GfkIcon } from '@gic-forge-kit/ngx';
import { GfkAvatar } from '@gic-forge-kit/ngx/avatar';
import { GfkButton } from '@gic-forge-kit/ngx/button';
import { GFK_LAYOUT } from '@gic-forge-kit/ngx/layout';
import { GfkPagination } from '@gic-forge-kit/ngx/pagination';
import { GFK_TABS } from '@gic-forge-kit/ngx/tabs';

export default {
  title: 'Components/Navigation and layout',
  decorators: [moduleMetadata({ imports: [GFK_LAYOUT, GFK_TABS, GfkPagination, GfkButton, GfkIcon, GfkAvatar] })],
  parameters: {
    docs: {
      description: {
        component: `**App shell** = translucent app bar (brand-red stripe) + **navigation rail** on the left (88px, icon above label; width in \`gfk.config.json → layout.navRailWidth\`) + main content. Below the mobile breakpoint the rail becomes a **bottom tab bar**.

Use rail items with the router:
\`\`\`html
<a gfkNavRailItem icon="receipt_long" label="Orders" routerLink="/orders" routerLinkActive="is-active" ariaCurrentWhenActive="page" badge="3"></a>
\`\`\`
**Tabs** use \`@angular/aria\` (arrow keys, Home/End). **Pagination** is used by the data table and works on its own.`,
      },
    },
  },
} satisfies Meta;
type Story = StoryObj;

const shell = (height: string) => `
<div style="height: ${height}; overflow: auto; border: 1px solid var(--gfk-color-border); border-radius: 12px; transform: translateZ(0)">
  <gfk-shell>
    <gfk-app-bar>
      <a gfkAppBarBrand href="#">GIC Forge Kit</a>
      <button gfkButton variant="ghost" intent="neutral" iconOnly aria-label="Notifications"><gfk-icon name="notifications" /></button>
      <gfk-theme-toggle />
      <gfk-avatar name="Ada Lovelace" size="sm" />
    </gfk-app-bar>
    <gfk-nav-rail>
      <a gfkNavRailItem icon="dashboard" label="Dashboard" href="#"></a>
      <a gfkNavRailItem icon="receipt_long" label="Orders" href="#" active badge="3"></a>
      <a gfkNavRailItem icon="group" label="Customers" href="#"></a>
      <a gfkNavRailItem icon="bar_chart" label="Reports" href="#"></a>
      <a gfkNavRailItem gfkNavRailFooter icon="settings" label="Settings" href="#"></a>
    </gfk-nav-rail>
    <gfk-page-header title="Orders" subtitle="All regions">
      <gfk-breadcrumb [items]="[{ label: 'Home', href: '#' }, { label: 'Sales', href: '#' }, { label: 'Orders' }]" />
      <button gfkButton><gfk-icon name="add" />New order</button>
    </gfk-page-header>
    <p class="gfk-text-muted">Page content…</p>
  </gfk-shell>
</div>`;

export const AppShell: Story = { render: () => ({ template: shell('560px') }) };
export const AppShellMobile: Story = {
  render: () => ({ template: shell('760px') }),
  globals: { viewport: { value: 'mobile' } },
  parameters: { docs: { story: { inline: false, iframeHeight: 820 } } },
};

export const Tabs: Story = {
  render: () => ({
    template: `<div class="docs-stack">
      <gfk-tabs label="Order sections">
        <gfk-tab label="Overview" icon="info">Overview content</gfk-tab>
        <gfk-tab label="Items" icon="list">Items content</gfk-tab>
        <gfk-tab label="History" icon="history">History content</gfk-tab>
        <gfk-tab label="Archived" disabled>Never shown</gfk-tab>
      </gfk-tabs>
      <gfk-tabs variant="segmented" label="Range">
        <gfk-tab label="Day">Today’s numbers</gfk-tab>
        <gfk-tab label="Week">This week</gfk-tab>
        <gfk-tab label="Month">This month</gfk-tab>
      </gfk-tabs>
    </div>`,
  }),
};

export const Pagination: Story = {
  render: () => ({
    props: { page: 4, size: 25 },
    template: `<gfk-pagination [length]="1240" [(pageIndex)]="page" [(pageSize)]="size" /><p class="gfk-text-sm gfk-text-muted gfk-mt-2">pageIndex={{ page }}, pageSize={{ size }}</p>`,
  }),
};

export const Breadcrumb: Story = {
  render: () => ({ template: `<gfk-breadcrumb [items]="[{ label: 'Home', href: '#' }, { label: 'Customers', href: '#' }, { label: 'Ada Lovelace' }]" />` }),
};
