import { Meta, StoryFn as Story } from '@storybook/nextjs';
import { Heading } from '.';
import { HeadingProps } from './type';

export default {
  title: 'Any/Heading',
  component: Heading,
  args: {
    children: 'O texto está escuro',
  },
  argTypes: {
    children: { type: 'string' },
  },
  parameters: {
    backgrounds: {
      default: 'dark',
    },
  },
} as Meta;

export const Light: Story<HeadingProps> = (args) => {
  return (
    <>
      <Heading {...args} />
    </>
  );
};

export const Dark: Story<HeadingProps> = (args) => {
  return (
    <>
      <Heading {...args} />
    </>
  );
};

Light.parameters = {
  backgrounds: {
    default: 'light',
  },
};

Dark.args = {
  children: 'O texto está claro',
  colorDark: false,
};
