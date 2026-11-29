import { getLocale, getTranslations } from "next-intl/server";

import { cvFileName, cvHref, cvSizeKb } from "@/lib/cv";

/** "CV indir · PDF, 142 KB" — the visitor's language decides the file (BR-CV-001). */
export async function CvDownload({ variant = "primary" }: { variant?: "primary" | "header" }) {
  const locale = await getLocale();
  const t = await getTranslations("About");
  const size = cvSizeKb(locale);
  if (size === null) return null;
  const className =
    variant === "header"
      ? "inline-flex min-h-11 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
      : "inline-flex min-h-11 items-center gap-2 rounded-md bg-primary px-6 font-medium text-primary-foreground hover:bg-primary/90";
  return (
    <a
      href={cvHref(locale)}
      download={cvFileName(locale)}
      type="application/pdf"
      className={className}
    >
      {t("cvDownload")}
      {variant === "primary" ? (
        <span className="font-mono text-xs opacity-80">· {t("cvMeta", { size })}</span>
      ) : (
        <span className="sr-only"> ({t("cvMeta", { size })})</span>
      )}
    </a>
  );
}
