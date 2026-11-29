import { l, type Project } from "@content";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";

import { projectCover, projectImages } from "@/lib/project-images";

import { LivePreview, type PreviewLabels } from "./live-preview";

/**
 * The preview desk (PLAN.md §11.1 signature element, REQ-008). preview.mode "iframe" → the live
 * preview; otherwise the screenshot gallery (V-07). Optional numbered notes sit next to the
 * device like spec-sheet annotations (home scene 5); on the detail page the case study below
 * already lists them.
 */
export async function PreviewDesk({ project, notes = [] }: { project: Project; notes?: string[] }) {
  const locale = await getLocale();
  const t = await getTranslations("Preview");
  const p = await getTranslations("Project");
  const name = l(project.name, locale);
  const live = project.preview.mode === "iframe" && project.liveUrl;

  const labels: PreviewLabels = {
    start: t("start"),
    device: t("device"),
    desktop: t("desktop"),
    mobile: t("mobile"),
    loading: t("loading"),
    failed: t("failed"),
    openSite: t("openSite"),
    close: t("close"),
    frameTitle: t("frameTitle", { name }),
    hint: t("hint"),
    newTab: p("newTab"),
    poster: t("poster", { name }),
  };

  return (
    <section aria-label={t("region")} className="spec-grid rounded-md border p-3 md:p-6">
      <div className={notes.length > 0 ? "grid gap-8 lg:grid-cols-12" : ""}>
        <div className={notes.length > 0 ? "lg:col-span-8" : ""}>
          {live ? (
            <LivePreview url={live} labels={labels} poster={projectCover(project.slug)} />
          ) : (
            <Gallery slug={project.slug} name={name} hasLiveUrl={Boolean(project.liveUrl)} />
          )}
        </div>
        {notes.length > 0 ? (
          <NotesList notes={notes} title={(await getTranslations("Home.desk"))("notes")} />
        ) : null}
      </div>
    </section>
  );
}

function NotesList({ notes, title }: { notes: string[]; title: string }) {
  return (
    <aside className="lg:col-span-4">
      <h3 className="eyebrow">{title}</h3>
      <ol className="mt-4 space-y-4 bg-background/80">
        {notes.map((note, i) => (
          <li
            key={note}
            className={`border-l-2 pl-4 ${i === 0 ? "border-accent" : "border-border-strong"}`}
          >
            <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
            <p className="mt-1 text-sm">{note}</p>
          </li>
        ))}
      </ol>
    </aside>
  );
}

async function Gallery({
  slug,
  name,
  hasLiveUrl,
}: {
  slug: string;
  name: string;
  hasLiveUrl: boolean;
}) {
  const t = await getTranslations("Preview");
  const { cover, desktop, mobile } = projectImages(slug);
  const wide = [...(cover ? [cover] : []), ...desktop];
  const note = hasLiveUrl ? null : t("noLiveUrl");

  if (wide.length === 0 && mobile.length === 0) {
    return (
      <div className="rounded-device border bg-surface">
        <div className="spec-grid flex aspect-[16/10] items-end bg-surface-muted p-6">
          <span className="font-mono text-2xl text-muted-foreground md:text-3xl">{name}</span>
        </div>
        <p className="border-t px-4 py-3 text-sm text-muted-foreground">
          {note ? `${note} ` : ""}
          {t("noImages")}
        </p>
      </div>
    );
  }

  return (
    <div>
      <h3 className="eyebrow">{t("gallery")}</h3>
      {note ? <p className="mt-2 text-sm text-muted-foreground">{note}</p> : null}
      <ul className="mt-4 grid gap-4 md:grid-cols-[2fr_1fr] md:items-start">
        {wide.map((image, i) => (
          <li key={image.src} className="md:col-start-1">
            <Image
              src={image.src}
              width={image.width}
              height={image.height}
              placeholder="blur"
              blurDataURL={image.blurDataURL}
              alt={t("desktopShot", { name, n: i + 1 })}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="w-full rounded-device border"
            />
          </li>
        ))}
        {mobile.map((image, i) => (
          <li key={image.src} className="mx-auto w-2/3 md:col-start-2 md:row-start-1 md:w-full">
            <Image
              src={image.src}
              width={image.width}
              height={image.height}
              placeholder="blur"
              blurDataURL={image.blurDataURL}
              alt={t("mobileShot", { name, n: i + 1 })}
              sizes="(min-width: 1024px) 25vw, 66vw"
              className="w-full rounded-device border"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
