import { Meta, StoryFn as Story } from '@storybook/nextjs';
import { HomeSpecialties } from '.';
import { HomeSpecialtiesProps } from './type';

import { specialties as mock } from './mock';

export default {
  title: 'Home/HomeSpecialties',
  component: HomeSpecialties,
  args: mock,
} as Meta;

export const Template: Story<HomeSpecialtiesProps> = (args) => {
  return (
    <>
      <HomeSpecialties {...args} />
    </>
  );
};
