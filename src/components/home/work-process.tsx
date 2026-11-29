import { l, workProcess } from "@content";
import { getLocale, getTranslations } from "next-intl/server";

/**
 * Scene 7 (PLAN.md §11.5): the site's only dark section. Five numbered steps, each with a proof
 * taken from a real project. Horizontal on wide screens, a vertical list on phones.
 */
export async function WorkProcess() {
  const locale = await getLocale();
  const t = await getTranslations("Home.process");

  return (
    <section aria-labelledby="calisma-baslik" className="bg-ink text-on-ink">
      <div className="mx-auto max-w-content px-4 py-section md:px-8">
        <p className="font-mono text-xs tracking-[0.08em] text-on-ink-muted uppercase">
          {t("eyebrow")}
        </p>
        <h2
          id="calisma-baslik"
          className="mt-3 max-w-3xl text-3xl font-semibold tracking-[-0.01em] md:text-4xl"
        >
          {t("title")}
        </h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {workProcess.map((step, index) => (
            <li key={step.key} className="border-t border-on-ink-muted/40 pt-5">
              <p className="font-mono text-sm text-on-ink-muted">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 text-xl font-medium">{l(step.title, locale)}</h3>
              <p className="mt-2 text-on-ink-muted">{l(step.body, locale)}</p>
              <p className="mt-4 text-sm">
                <span className="font-mono text-xs tracking-[0.08em] text-on-ink-muted uppercase">
                  {t("proof")}
                </span>
                <br />
                {l(step.proof, locale)}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
