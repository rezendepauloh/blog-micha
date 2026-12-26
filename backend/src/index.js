'use strict';

const PUBLIC_READ_ACTIONS = [
  'api::base.base.find',
  'api::home.home.find',
  'api::about.about.find',
  'api::post.post.find',
  'api::post.post.findOne',
  'api::author.author.find',
  'api::author.author.findOne',
  'api::category.category.find',
  'api::category.category.findOne',
  'api::tag.tag.find',
  'api::tag.tag.findOne',
];

async function grantPublicReadPermissions(strapi) {
  const publicRole = await strapi
    .query('plugin::users-permissions.role')
    .findOne({ where: { type: 'public' } });

  if (!publicRole) return;

  for (const action of PUBLIC_READ_ACTIONS) {
    const existing = await strapi
      .query('plugin::users-permissions.permission')
      .findOne({ where: { action, role: publicRole.id } });

    if (!existing) {
      await strapi.query('plugin::users-permissions.permission').create({
        data: { action, role: publicRole.id },
      });
    }
  }
}

module.exports = {
  register() {},

  async bootstrap({ strapi }) {
    try {
      await grantPublicReadPermissions(strapi);
    } catch (err) {
      strapi.log.warn(
        `Could not configure public read permissions automatically: ${err.message}`,
      );
    }
  },
};
