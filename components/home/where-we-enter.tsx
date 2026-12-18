import { entryStates } from "@/lib/services";

/**
 * Where we start. A long heading with the answer offset beneath it and
 * the real starting points listed in reading order.
 */
export function WhereWeEnter() {
  return (
    <section
      aria-labelledby="enter-heading"
      className="bg-paper py-24 text-ink md:py-28"
    >
      <div className="shell grid gap-10 md:grid-cols-12">
        <h2
          id="enter-heading"
          className="display-crop font-display text-[clamp(2.75rem,7.5vw,7.5rem)] font-bold uppercase md:col-span-10"
        >
          Start with what you have.
        </h2>
        <div className="grid gap-10 md:col-span-12 md:grid-cols-12 md:gap-10">
          <p className="max-w-[40ch] text-xl leading-relaxed text-ink/75 text-pretty md:col-span-5">
            Bring us an early idea, an existing product, a manual process or
            software that needs attention. We will help you decide what to do
            next and can stay through delivery.
          </p>
          <ul
            aria-label="Project states we can start from"
            className="grid gap-x-10 sm:grid-cols-2 md:col-span-6 md:col-start-7"
          >
            {entryStates.map((state) => (
              <li
                key={state}
                className="border-b border-ink/12 py-3 text-lg font-medium"
              >
                {state}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
