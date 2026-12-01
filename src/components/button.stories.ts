import type { Meta, StoryObj } from '@storybook/angular';
import { argsToTemplate, moduleMetadata } from '@storybook/angular';
import { GfkIcon } from '@gic-forge-kit/ngx';
import { GfkButton, GfkButtonGroup } from '@gic-forge-kit/ngx/button';

const meta: Meta<GfkButton> = {
  title: 'Components/Button',
  component: GfkButton,
  decorators: [moduleMetadata({ imports: [GfkButton, GfkIcon, GfkButtonGroup] })],
  argTypes: {
    variant: { control: 'select', options: ['solid', 'outline', 'soft', 'ghost', 'link'] },
    intent: { control: 'select', options: ['primary', 'secondary', 'success', 'warning', 'danger', 'neutral'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
  args: { variant: 'solid', intent: 'primary', size: 'md', loading: false, disabled: false, pill: false, block: false },
  render: (args) => ({ props: args, template: `<button gfkButton ${argsToTemplate(args)}>Save changes</button>` }),
  parameters: {
    docs: {
      description: {
        component: `Buttons on native \`<button>\` / \`<a>\` elements – native keyboard and form behaviour for free.

**Rules:** one \`solid primary\` per view · Cancel is \`outline neutral\` · primary action last (right) · destructive actions use \`intent="danger"\` with an explicit verb ("Delete invoice") · \`disabled\` uses \`aria-disabled\` so the button stays focusable and can explain itself in a tooltip · \`loading\` keeps the width and blocks clicks.

Change defaults for a feature: \`providers: [provideGfkButtonDefaults({ size: 'sm' })]\`.`,
      },
    },
  },
};
export default meta;
type Story = StoryObj<GfkButton>;

export const Playground: Story = {};

export const Variants: Story = {
  render: () => ({
    props: { variants: ['solid', 'outline', 'soft', 'ghost', 'link'], intents: ['primary', 'secondary', 'success', 'warning', 'danger', 'neutral'] },
    template: `<div class="docs-stack">
      @for (v of variants; track v) {
        <div class="docs-row"><code style="width: 64px">{{ v }}</code>
          @for (i of intents; track i) { <button gfkButton [variant]="v" [intent]="i">{{ i }}</button> }
        </div>
      }
    </div>`,
  }),
};

export const SizesAndShapes: Story = {
  render: () => ({
    template: `<div class="docs-row">
      <button gfkButton size="sm">Small 28</button>
      <button gfkButton>Medium 36</button>
      <button gfkButton size="lg">Large 44</button>
      <button gfkButton pill>Pill</button>
    </div>`,
  }),
};

export const WithIcons: Story = {
  render: () => ({
    template: `<div class="docs-row">
      <button gfkButton><gfk-icon name="add" />New order</button>
      <button gfkButton variant="outline" intent="neutral">Next<gfk-icon gfkIconEnd name="arrow_forward" /></button>
      <button gfkButton variant="ghost" intent="neutral" iconOnly aria-label="Settings"><gfk-icon name="settings" /></button>
      <button gfkButton variant="soft" intent="danger"><gfk-icon name="delete" />Delete invoice</button>
    </div>`,
  }),
};

export const States: Story = {
  render: () => ({
    template: `<div class="docs-row">
      <button gfkButton loading>Saving</button>
      <button gfkButton disabled>Disabled</button>
      <button gfkButton variant="outline" disabled>Disabled outline</button>
      <a gfkButton variant="link" href="#">Link button</a>
    </div>`,
  }),
};

export const Group: Story = {
  render: () => ({
    template: `<div gfkButtonGroup aria-label="Range">
      <button gfkButton variant="outline" intent="neutral" aria-pressed="true">Day</button>
      <button gfkButton variant="outline" intent="neutral" aria-pressed="false">Week</button>
      <button gfkButton variant="outline" intent="neutral" aria-pressed="false">Month</button>
    </div>`,
  }),
};
