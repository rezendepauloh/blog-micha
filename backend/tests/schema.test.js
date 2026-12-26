const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const apiDir = path.join(__dirname, '..', 'src', 'api');
const componentsDir = path.join(__dirname, '..', 'src', 'components');

const expectedContentTypes = [
  'base',
  'home',
  'about',
  'post',
  'author',
  'category',
  'tag',
];

const expectedComponents = [
  'menu/menu-link.json',
  'menu/header.json',
  'layout/footer-media.json',
  'layout/footer-phone.json',
  'layout/footer-email.json',
  'layout/footer.json',
  'home/carousel-item.json',
  'home/link-specialty.json',
  'home/specialty.json',
];

test('all expected Strapi 5 content-type schemas exist and are valid JSON', () => {
  for (const ct of expectedContentTypes) {
    const schemaPath = path.join(apiDir, ct, 'content-types', ct, 'schema.json');
    assert.ok(fs.existsSync(schemaPath), `Missing schema: ${schemaPath}`);
    const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf8'));
    assert.equal(schema.info.singularName, ct);
    assert.ok(schema.attributes && typeof schema.attributes === 'object');
  }
});

test('all expected Strapi 5 component schemas exist and are valid JSON', () => {
  for (const comp of expectedComponents) {
    const compPath = path.join(componentsDir, comp);
    assert.ok(fs.existsSync(compPath), `Missing component: ${compPath}`);
    const schema = JSON.parse(fs.readFileSync(compPath, 'utf8'));
    assert.ok(schema.attributes && typeof schema.attributes === 'object');
  }
});

test('post schema has required relations for blog GraphQL queries', () => {
  const schemaPath = path.join(
    apiDir,
    'post',
    'content-types',
    'post',
    'schema.json',
  );
  const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf8'));
  assert.equal(schema.attributes.author.type, 'relation');
  assert.equal(schema.attributes.category.type, 'relation');
  assert.equal(schema.attributes.tags.type, 'relation');
  assert.equal(schema.attributes.slug.type, 'uid');
});
