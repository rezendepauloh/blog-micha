import { Meta, StoryFn as Story } from '@storybook/nextjs';
import { HomeCarousel } from '.';
import { HomeCarouselProps } from './type';

import mock from './mock';

export default {
  title: 'Home/HomeCarousel',
  component: HomeCarousel,
  args: mock,
} as Meta;

export const Template: Story<HomeCarouselProps> = (args) => {
  return (
    <>
      <HomeCarousel {...args} />
    </>
  );
};
