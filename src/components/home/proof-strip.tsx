import { getTranslations } from "next-intl/server";

/**
 * Scene 2 (PLAN.md §11.5): a thin full-width band of measured facts in mono. Facts only
 * (content/projects.ts metrics); no animated counters.
 */
export async function ProofStrip() {
  const t = await getTranslations("Home.proof");
  const items = [t("platforms"), t("pages"), t("tests"), t("live")];
  return (
    <section aria-label={t("label")} className="border-b bg-surface">
      <ul className="mx-auto grid max-w-content grid-cols-1 gap-x-8 gap-y-2 px-4 py-6 font-mono text-sm sm:grid-cols-2 md:px-8 lg:grid-cols-4">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-4 shrink-0 bg-accent" />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
