import { expect, test } from 'vitest';
import Tag from './src/Tag.js';

test('void and paired tags', () => {
  expect(String(new Tag('br'))).toBe('<br>');
  expect(String(new Tag('img', { src: 'a.png' }))).toBe('<img src="a.png">');
  expect(String(new Tag('div'))).toBe('<div></div>');
  expect(String(new Tag('label', { for: 'email' }, 'Email')))
    .toBe('<label for="email">Email</label>');
});

test('nested tags escape text and attribute values once', () => {
  const child = new Tag('span', { title: '"&' }, '<x>');
  expect(String(new Tag('div', {}, [child])))
    .toBe('<div><span title="&quot;&amp;">&lt;x&gt;</span></div>');
});
