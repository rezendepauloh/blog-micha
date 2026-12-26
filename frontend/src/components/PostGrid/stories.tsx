import { Meta, StoryFn as Story } from '@storybook/nextjs';
import { PostGrid } from '.';
import { PostGridProps } from './type';

import mock from './mock';

export default {
  title: 'Post/PostGrid',
  component: PostGrid,
} as Meta;

export const Template: Story<PostGridProps> = (args) => {
  return (
    <>
      <PostGrid {...args} />
    </>
  );
};

Template.args = mock;
