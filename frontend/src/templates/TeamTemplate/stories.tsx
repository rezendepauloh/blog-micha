import { Meta, StoryFn as Story } from '@storybook/nextjs';
import { TeamTemplate } from '.';
import { TeamTemplateProps } from './type';
import RouterMock from 'utils/mockRouter';

import {
  mockAboutTemplateWithImage as mockImage,
  mockAboutTemplateWithoutImage as MockWithoutImage,
} from './mock';

export default {
  title: 'Templates/TeamTemplate',
  component: TeamTemplate,
} as Meta;

export const TemplateWithImageLogo: Story<TeamTemplateProps> = (args) => {
  return (
    <RouterMock url="/equipe">
      <TeamTemplate {...args} />
    </RouterMock>
  );
};

TemplateWithImageLogo.args = mockImage;

export const TemplateWithoutImageLogo: Story<TeamTemplateProps> = (args) => {
  return (
    <RouterMock url="/equipe">
      <TeamTemplate {...args} />
    </RouterMock>
  );
};

TemplateWithoutImageLogo.args = MockWithoutImage;
