import { Meta, StoryFn as Story } from '@storybook/nextjs';
import { HeaderMenu } from '.';
import { HeaderMenuProps } from './type';
import mock from './mock';
import RouterMock from 'utils/mockRouter';

export default {
  title: 'Header/HeaderMenu',
  component: HeaderMenu,
  args: mock,
} as Meta;

export const Template: Story<HeaderMenuProps> = (args) => {
  return (
    <RouterMock>
      <HeaderMenu {...args} />
    </RouterMock>
  );
};
