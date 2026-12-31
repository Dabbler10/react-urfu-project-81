export type Attributes = Record<string, string | number | undefined>;

const voidTags = new Set('area base br col embed hr img input link meta param source track wbr'.split(' '));

export function escapeHtml(value: string): string {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}

export default class Tag {
  constructor(
    private name: string,
    private attributes: Attributes = {},
    private content: string | Tag[] = '',
  ) {}

  toString(): string {
    const attributes = Object.entries(this.attributes)
      .filter(([, value]) => value !== undefined)
      .map(([key, value]) => ` ${key}="${escapeHtml(String(value))}"`)
      .join('');
    const start = `<${this.name}${attributes}>`;
    if (voidTags.has(this.name)) return start;
    const body = typeof this.content === 'string' ? escapeHtml(this.content) : this.content.join('');
    return `${start}${body}</${this.name}>`;
  }
}
