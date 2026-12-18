import { entryStates } from "@/lib/services";

/**
 * Where we start. A long heading with the answer offset beneath it and
 * the real starting points listed in reading order.
 */
export function WhereWeEnter() {
  return (
    <section
      aria-labelledby="enter-heading"
      className="bg-paper py-24 text-ink md:py-36"
    >
      <div className="shell grid gap-10 md:grid-cols-12">
        <h2
          id="enter-heading"
          className="display-crop font-display text-[clamp(2.75rem,7.5vw,7.5rem)] font-bold uppercase md:col-span-10"
        >
          Start with what you have.
        </h2>
        <div className="grid gap-10 md:col-span-7 md:col-start-6 md:grid-cols-2 md:gap-12">
          <p className="text-lg leading-relaxed text-ink/75 text-pretty">
            Bring us an early idea, an existing product, a manual process or
            software that needs attention. We will help you decide what to do
            next and can stay through delivery.
          </p>
          <ul
            aria-label="Project states we can start from"
            className="flex flex-col"
          >
            {entryStates.map((state) => (
              <li
                key={state}
                className="border-b border-ink/12 py-3 text-lg font-medium first:pt-0"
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
