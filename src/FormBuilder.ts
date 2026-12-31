import Tag, { type Attributes } from './Tag.js';

type InputOptions = {
  as?: 'input' | 'textarea';
  label?: string;
  labelHtml?: Attributes;
  [key: string]: string | number | Attributes | undefined;
};

export default class FormBuilder<T extends object> {
  readonly fields: Tag[] = [];

  constructor(private template: T) {}

  input(name: string, { as, label, labelHtml, ...rest }: InputOptions = {}): void {
    if (!Object.hasOwn(this.template, name)) {
      throw new Error(`Field '${name}' does not exist in the template.`);
    }
    const value = String(this.template[name as keyof T] ?? '');
    const attrs = Object.fromEntries(
      Object.entries(rest).filter((entry): entry is [string, string | number] =>
        typeof entry[1] === 'string' || typeof entry[1] === 'number'),
    );
    const caption = label ?? name.charAt(0).toUpperCase() + name.slice(1);
    this.fields.push(new Tag('label', { for: name, ...labelHtml }, caption));
    const field = as === 'textarea'
      ? new Tag('textarea', { cols: 20, rows: 40, name, ...attrs }, value)
      : new Tag('input', { name, type: 'text', value, ...attrs });
    this.fields.push(field);
  }

  submit(value = 'Save'): void {
    this.fields.push(new Tag('input', { type: 'submit', value }));
  }
}
