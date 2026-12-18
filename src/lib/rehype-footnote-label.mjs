// Rehype plugin: the footnotes heading ("Footnotes" by default) in the language of the text.
// Hindi files (…/hi/…) and any text that is mostly Devanagari get "टिप्पणियाँ".
const DEV = /[\u0900-\u097F]/g;
const LATIN = /[A-Za-z]/g;

const isHindi = (file) => {
  const path = file.history?.[0] ?? file.path ?? '';
  if (/[\\/]hi[\\/]/.test(path)) return true;
  if (/[\\/]en[\\/]/.test(path)) return false;
  const text = String(file.value ?? '');
  return (text.match(DEV)?.length ?? 0) > (text.match(LATIN)?.length ?? 0);
};

const walk = (node, fn) => {
  fn(node);
  for (const c of node.children ?? []) walk(c, fn);
};

export function rehypeFootnoteLabel() {
  return (tree, file) => {
    if (!isHindi(file)) return;
    walk(tree, (n) => {
      if (n.type === 'element' && n.tagName === 'h2' && n.properties?.id === 'footnote-label') {
        n.children = [{ type: 'text', value: 'टिप्पणियाँ' }];
      }
    });
  };
}
