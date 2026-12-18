/**
 * The start of a long text, cut at a word boundary with an ellipsis: for cards that show only a few
 * lines of an article's summary (CSS line-clamp), so pages listing hundreds of articles stay small.
 */
export function clip(text: string, max: number): string {
  const c = [...text];
  if (c.length <= max) return text;
  const cut = c.slice(0, max).join('');
  const sp = cut.lastIndexOf(' ');
  return `${(sp > max * 0.6 ? cut.slice(0, sp) : cut).replace(/[,;:—–-]\s*$/, '')}…`;
}
