import { expect, test } from 'vitest';
import HexletCode from './src/index.js';

const template = { name: 'rob', job: 'hexlet', gender: 'm' };

test('empty form with default and custom destinations', () => {
  expect(HexletCode.formFor(template, {}, () => {}))
    .toBe('<form method="post" action="#"></form>');
  expect(HexletCode.formFor(template, { url: '/users' }, () => {}))
    .toBe('<form method="post" action="/users"></form>');
});

test('fields follow callback order and accept extra attributes', () => {
  const html = HexletCode.formFor(template, {}, (f) => {
    f.input('name', { class: 'user-input' });
    f.input('job', { as: 'textarea' });
  });
  expect(html).toBe('<form method="post" action="#">'
    + '<label for="name">Name</label><input name="name" type="text" value="rob" class="user-input">'
    + '<label for="job">Job</label><textarea cols="20" rows="40" name="job">hexlet</textarea></form>');
});

test('textarea dimensions can be overridden', () => {
  const html = HexletCode.formFor(template, {}, f =>
    f.input('job', { as: 'textarea', rows: 50, cols: 50 }));
  expect(html).toContain('<textarea cols="50" rows="50" name="job">hexlet</textarea>');
});

test('unknown fields are rejected', () => {
  expect(() => HexletCode.formFor(template, {}, f => f.input('age')))
    .toThrow("Field 'age' does not exist in the template.");
});

test('label options stay on the label and submit defaults to Save', () => {
  const html = HexletCode.formFor(template, { method: 'post' }, f => {
    f.input('job', { label: 'Profession', labelHtml: { class: 'label-lg' } });
    f.submit();
  });
  expect(html).toBe('<form method="post" action="#">'
    + '<label for="job" class="label-lg">Profession</label>'
    + '<input name="job" type="text" value="hexlet">'
    + '<input type="submit" value="Save"></form>');
});

test('custom submit and escaped values', () => {
  const html = HexletCode.formFor({ name: '"<&', job: null }, {}, f => {
    f.input('name');
    f.input('job', { as: 'textarea' });
    f.submit('Wow');
  });
  expect(html).toContain('value="&quot;&lt;&amp;"');
  expect(html).toContain('name="job"></textarea>');
  expect(html).toContain('<input type="submit" value="Wow">');
});
