import { Meta, StoryFn as Story } from '@storybook/nextjs';
import { Post } from '.';
import { PostProps } from './type';

import mock from './mock';

export default {
  title: 'Post/Post',
  component: Post,
  args: mock,
} as Meta<PostProps>;

export const Template: Story<PostProps> = (args) => {
  return (
    <div>
      <Post {...args} />
    </div>
  );
};
