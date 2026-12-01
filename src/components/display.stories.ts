import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { GfkIcon } from '@gic-forge-kit/ngx';
import { GfkAlert } from '@gic-forge-kit/ngx/alert';
import { GfkAvatar, GfkAvatarGroup } from '@gic-forge-kit/ngx/avatar';
import { GfkBadge, GfkTag } from '@gic-forge-kit/ngx/badge';
import { GfkButton } from '@gic-forge-kit/ngx/button';
import { GFK_CARD, GfkDivider } from '@gic-forge-kit/ngx/card';
import { GfkEmptyState } from '@gic-forge-kit/ngx/empty-state';
import { GfkProgress, GfkSkeleton } from '@gic-forge-kit/ngx/progress';
import { GfkSpinner } from '@gic-forge-kit/ngx/spinner';

const imports = [GfkIcon, GfkAlert, GfkAvatar, GfkAvatarGroup, GfkBadge, GfkTag, GfkButton, GFK_CARD, GfkDivider, GfkEmptyState, GfkProgress, GfkSkeleton, GfkSpinner];
const intents = ['primary', 'secondary', 'success', 'warning', 'danger', 'info', 'neutral', 'accent', 'highlight'];

export default {
  title: 'Components/Display and feedback',
  decorators: [moduleMetadata({ imports })],
  parameters: {
    docs: {
      description: {
        component: `Small building blocks. Import each from its entry point, e.g. \`import { GfkBadge, GfkTag } from '@gic-forge-kit/ngx/badge'\`.

Colour is never the only signal: alerts carry an icon per intent, badges carry text, errors use \`role="alert"\`.`,
      },
    },
  },
} satisfies Meta;
type Story = StoryObj;

export const Badges: Story = {
  render: () => ({
    props: { intents },
    template: `<div class="docs-stack">
      <div class="docs-row">@for (i of intents; track i) { <gfk-badge [intent]="i">{{ i }}</gfk-badge> }</div>
      <div class="docs-row">@for (i of intents; track i) { <gfk-badge [intent]="i" variant="solid">{{ i }}</gfk-badge> }</div>
      <div class="docs-row">@for (i of intents; track i) { <gfk-badge [intent]="i" variant="outline" dot>{{ i }}</gfk-badge> }</div>
    </div>`,
  }),
};

export const Tags: Story = {
  render: () => ({
    props: { tags: ['Singapore', 'Equities', 'Q4'], remove(t: string) { this['tags'] = this['tags'].filter((x: string) => x !== t); } },
    template: `<div class="docs-row">
      @for (t of tags; track t) { <gfk-tag intent="primary" removable [removeLabel]="'Remove ' + t" (removed)="remove(t)">{{ t }}</gfk-tag> }
      <gfk-tag intent="accent">Brand</gfk-tag><gfk-tag intent="highlight">New</gfk-tag>
    </div>`,
  }),
};

export const Alerts: Story = {
  render: () => ({
    template: `<div class="docs-stack">
      <gfk-alert intent="info" title="Heads up">Maintenance on Sunday 02:00–03:00 SGT.</gfk-alert>
      <gfk-alert intent="success" title="Saved">Your changes are live.</gfk-alert>
      <gfk-alert intent="warning" title="Almost at your limit" dismissible>90% of your quota is used.
        <button gfkAlertActions gfkButton size="sm" variant="outline" intent="neutral">Upgrade</button></gfk-alert>
      <gfk-alert intent="danger" title="Payment failed">The card was declined. Try another card.</gfk-alert>
      <gfk-alert intent="info" banner>Banner style for page-wide messages.</gfk-alert>
    </div>`,
  }),
};

export const Cards: Story = {
  render: () => ({
    template: `<div class="gfk-grid gfk-grid-auto gfk-gap-4">
      <gfk-card>
        <gfk-card-header title="Outlined" subtitle="Default card"><button gfkCardActions gfkButton variant="ghost" intent="neutral" size="sm" iconOnly aria-label="More"><gfk-icon name="more_vert" size="sm" /></button></gfk-card-header>
        <gfk-card-body>Use for grouped content.</gfk-card-body>
        <gfk-card-footer><button gfkButton variant="outline" intent="neutral" size="sm">Cancel</button><button gfkButton size="sm">Open</button></gfk-card-footer>
      </gfk-card>
      <gfk-card variant="elevated"><gfk-card-header title="Elevated" /><gfk-card-body>Soft shadow, no border.</gfk-card-body></gfk-card>
      <gfk-card interactive tabindex="0"><gfk-card-header title="Interactive" /><gfk-card-body>Lifts on hover. Make the whole card a link or button.</gfk-card-body></gfk-card>
    </div>`,
  }),
};

export const Avatars: Story = {
  render: () => ({
    template: `<div class="docs-row">
      <gfk-avatar name="Ada Lovelace" size="sm" /><gfk-avatar name="Grace Hopper" /><gfk-avatar name="Alan Turing" size="lg" /><gfk-avatar name="Katherine Johnson" size="xl" shape="square" />
      <span gfkAvatarGroup><gfk-avatar name="A B" /><gfk-avatar name="C D" /><gfk-avatar name="E F" /></span>
    </div>`,
  }),
};

export const Loading: Story = {
  render: () => ({
    template: `<div class="docs-stack" style="max-width: 420px">
      <div class="docs-row"><gfk-spinner size="sm" /><gfk-spinner label="Loading orders" /><gfk-spinner size="lg" /></div>
      <gfk-progress [value]="64" label="Upload" />
      <gfk-progress intent="success" [value]="100" label="Done" />
      <gfk-progress label="Loading" />
      <div class="gfk-flex gfk-gap-3 gfk-items-center"><gfk-skeleton shape="circle" width="40px" height="40px" /><div class="gfk-flex-1 docs-stack" style="gap: 8px"><gfk-skeleton width="60%" /><gfk-skeleton /></div></div>
    </div>`,
  }),
};

export const EmptyState: Story = {
  render: () => ({
    template: `<gfk-card><gfk-empty-state title="No reports yet" description="Reports you create will appear here." icon="bar_chart">
      <button gfkButton gfkEmptyActions><gfk-icon name="add" />Create report</button>
    </gfk-empty-state></gfk-card>`,
  }),
};
