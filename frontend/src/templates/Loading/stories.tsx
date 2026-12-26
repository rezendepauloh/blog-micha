import { Meta, StoryFn as Story } from '@storybook/nextjs';
import { Loading } from './';

export default {
  title: 'Templates/Loading',
  component: Loading,
} as Meta;

export const Template: Story = () => {
  return (
    <>
      <Loading />
    </>
  );
};
