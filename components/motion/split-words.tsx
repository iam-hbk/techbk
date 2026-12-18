import { Fragment } from "react";

/**
 * Splits a line of text into masked words so a reveal can lift each one
 * out of its own clip. Screen readers get the plain text once.
 */
export function SplitWords({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <Fragment key={`${word}-${i}`}>
            <span className="sw">
              <span className="sw-i">{word}</span>
            </span>
            {i < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </span>
    </>
  );
}
