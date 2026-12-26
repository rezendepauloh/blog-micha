import { Meta, StoryFn as Story } from '@storybook/nextjs';
import { ContactTemplate } from '.';
import { ContactTemplateProps } from './type';
import RouterMock from 'utils/mockRouter';

import {
  mockAboutTemplateWithImage as mockImage,
  mockAboutTemplateWithoutImage as MockWithoutImage,
} from './mock';

export default {
  title: 'Templates/ContactTemplate',
  component: ContactTemplate,
} as Meta;

export const TemplateWithImageLogo: Story<ContactTemplateProps> = (args) => {
  return (
    <RouterMock url="/contato">
      <ContactTemplate {...args} />
    </RouterMock>
  );
};

TemplateWithImageLogo.args = mockImage;

export const TemplateWithoutImageLogo: Story<ContactTemplateProps> = (args) => {
  return (
    <RouterMock url="/contato">
      <ContactTemplate {...args} />
    </RouterMock>
  );
};

TemplateWithoutImageLogo.args = MockWithoutImage;
