import Tag, { type Attributes } from './Tag.js';
import FormBuilder from './FormBuilder.js';

export default class HexletCode {
  static formFor<T extends object>(
    template: T,
    { url = '#', ...attributes }: Attributes,
    configure: (form: FormBuilder<T>) => void,
  ): string {
    const form = new FormBuilder(template);
    configure(form);
    return new Tag('form', { action: url, method: 'post', ...attributes }, form.fields).toString();
  }
}
