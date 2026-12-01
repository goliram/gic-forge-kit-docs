import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { GfkButton } from '@gic-forge-kit/ngx/button';
import { LoginPattern } from './login';
import { OrdersPagePattern } from './orders-page';
import { RegistrationPattern } from './registration';
import { ConfirmPattern } from './confirm';

const meta: Meta = {
  title: 'Patterns/Live examples',
  decorators: [moduleMetadata({ imports: [LoginPattern, OrdersPagePattern, RegistrationPattern, ConfirmPattern, GfkButton] })],
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
};
export default meta;
type Story = StoryObj;

export const Login: Story = { render: () => ({ template: '<pattern-login />' }) };
export const DataTablePage: Story = { render: () => ({ template: '<div style="padding: 16px"><pattern-orders-page /></div>' }) };
export const FormWithValidation: Story = { render: () => ({ template: '<div style="padding: 16px"><pattern-registration /></div>' }) };
export const ConfirmDestructiveAction: Story = { render: () => ({ template: '<div style="padding: 16px"><pattern-confirm /></div>' }) };
