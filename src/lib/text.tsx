import type { ReactNode } from "react";

/** Wrap one phrase of a brochure sentence in <em> (the gold italic). If the phrase is not found, the text is returned unchanged. */
export function em(text: string, phrase: string): ReactNode {
  const i = text.indexOf(phrase);
  if (i < 0) return text;
  return <>{text.slice(0, i)}<em>{phrase}</em>{text.slice(i + phrase.length)}</>;
}

/**
 * Break a heading into display lines: the text before the phrase, then the phrase in gold italic, then any rest.
 * lines("What makes a house a home?", "a home?") -> ["What makes a house", <em>a home?</em>]
 */
export function lines(text: string, phrase?: string): ReactNode[] {
  const i = phrase ? text.indexOf(phrase) : -1;
  if (!phrase || i < 0) return [text];
  const before = text.slice(0, i).trim(), after = text.slice(i + phrase.length).trim();
  return [before, <em key="em">{phrase}{after && !/^\w/.test(after) ? after : ""}</em>, /^\w/.test(after) ? after : ""].filter(Boolean);
}
