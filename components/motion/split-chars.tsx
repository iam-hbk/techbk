import { Fragment } from "react";

/**
 * Splits a short display line into letters, kept in words so lines only
 * break between words. Screen readers get the plain text once.
 */
export function SplitChars({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={`${word}-${w}`}>
            <span className="inline-block whitespace-nowrap">
              {Array.from(word).map((ch, c) => (
                <span key={c} className="sc inline-block">
                  {ch}
                </span>
              ))}
            </span>
            {w < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </span>
    </>
  );
}
