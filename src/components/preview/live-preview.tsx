"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { PREVIEW } from "@/config/preview";

/**
 * Live preview (REQ-008, the site's signature element). Nothing is loaded until the visitor
 * asks (BR-PRV-002). Desktop view renders the site at 1280 px and scales it to the desk; phone
 * view renders at 390 px. On small screens the preview opens as a full-screen <dialog> (Esc and
 * the close button return focus). The iframe is sandboxed (BR-PRV-003); which origins may load at
 * all is fixed by the portfolio's CSP frame-src (BR-PRV-004). A site that does not finish loading
 * within P-02 shows an error with a new-tab link.
 */
type Poster = { src: string; width: number; height: number; blurDataURL: string } | null;

export type PreviewLabels = {
  start: string;
  device: string;
  desktop: string;
  mobile: string;
  loading: string;
  failed: string;
  openSite: string;
  close: string;
  frameTitle: string;
  hint: string;
  newTab: string;
  poster: string;
};

type Phase = "idle" | "loading" | "ready" | "failed";
type Device = "desktop" | "mobile";

const SANDBOX =
  "allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox";

function useWidth(ref: React.RefObject<HTMLElement | null>) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setWidth(entry.contentRect.width);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
    };
  }, [ref]);
  return width;
}

function Frame({
  url,
  title,
  device,
  width,
  onLoad,
}: {
  url: string;
  title: string;
  device: Device;
  width: number;
  onLoad: () => void;
}) {
  const size = device === "desktop" ? PREVIEW.desktop : PREVIEW.mobile;
  const scale = width > 0 ? Math.min(1, width / size.width) : 1;
  return (
    <div
      className="relative mx-auto overflow-hidden rounded-device border border-border-strong bg-surface"
      style={{ width: size.width * scale, height: size.height * scale }}
    >
      <iframe
        src={url}
        title={title}
        sandbox={SANDBOX}
        referrerPolicy="strict-origin-when-cross-origin"
        onLoad={onLoad}
        className="absolute top-0 left-0 origin-top-left border-0 bg-white"
        style={{ width: size.width, height: size.height, transform: `scale(${String(scale)})` }}
      />
    </div>
  );
}

export function LivePreview({
  url,
  labels,
  poster,
}: {
  url: string;
  labels: PreviewLabels;
  poster: Poster;
}) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [device, setDevice] = useState<Device>("desktop");
  const desk = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [inDialog, setInDialog] = useState(false);
  const width = useWidth(desk);

  useEffect(() => {
    if (phase !== "loading") return;
    const timer = window.setTimeout(() => {
      setPhase((current) => (current === "loading" ? "failed" : current));
    }, PREVIEW.timeoutMs);
    return () => {
      window.clearTimeout(timer);
    };
  }, [phase]);

  function start() {
    const small = window.matchMedia(`(max-width: ${String(PREVIEW.dialogBelow - 1)}px)`).matches;
    setPhase("loading");
    if (small) {
      setDevice("mobile");
      setInDialog(true);
      dialog.current?.showModal();
    }
  }

  function closeDialog() {
    dialog.current?.close();
  }

  const loaded = () => {
    setPhase((current) => (current === "loading" ? "ready" : current));
  };
  const status = phase === "loading" ? labels.loading : phase === "failed" ? labels.failed : "";

  const openLink = (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center gap-2 font-medium text-accent underline underline-offset-4"
    >
      {labels.openSite} <span aria-hidden="true">↗</span>
      <span className="sr-only">{labels.newTab}</span>
    </a>
  );

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="group" aria-label={labels.device} className="hidden gap-2 md:flex">
          {(["desktop", "mobile"] as const).map((d) => (
            <button
              key={d}
              type="button"
              aria-pressed={device === d}
              onClick={() => {
                setDevice(d);
              }}
              className={`inline-flex min-h-11 items-center rounded-sm border px-4 text-sm ${
                device === d
                  ? "border-foreground bg-foreground text-background"
                  : "border-border-strong/60 hover:border-foreground"
              }`}
            >
              {d === "desktop" ? labels.desktop : labels.mobile}
            </button>
          ))}
        </div>
        {openLink}
      </div>

      <div ref={desk} className="mt-4">
        {phase === "idle" || inDialog ? (
          <div className="relative overflow-hidden rounded-device border bg-surface-muted">
            {poster ? (
              <Image
                src={poster.src}
                width={poster.width}
                height={poster.height}
                placeholder="blur"
                blurDataURL={poster.blurDataURL}
                alt={labels.poster}
                sizes="(min-width: 1024px) 66vw, 100vw"
                className="aspect-[16/10] w-full object-cover object-top"
              />
            ) : (
              <div className="spec-grid aspect-[16/10]" />
            )}
            <div className="absolute inset-0 grid place-items-center bg-background/40">
              <button
                type="button"
                onClick={start}
                className="inline-flex min-h-11 items-center rounded-md bg-primary px-6 font-medium text-primary-foreground shadow-none hover:bg-primary/90"
              >
                {labels.start}
              </button>
            </div>
          </div>
        ) : (
          <Frame
            url={url}
            title={labels.frameTitle}
            device={device}
            width={width}
            onLoad={loaded}
          />
        )}
      </div>

      <p className="mt-3 text-sm text-muted-foreground" aria-live="polite">
        {status ? <span className="font-medium text-foreground">{status} </span> : null}
        {phase === "failed" ? openLink : labels.hint}
      </p>

      <dialog
        ref={dialog}
        aria-label={labels.frameTitle}
        onClose={() => {
          setInDialog(false);
          setPhase("idle");
        }}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-background p-0 backdrop:bg-black/60"
      >
        {inDialog ? (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between gap-2 border-b px-3">
              <p className="truncate font-mono text-xs text-muted-foreground" aria-live="polite">
                {status}
              </p>
              <button
                type="button"
                onClick={closeDialog}
                className="inline-flex min-h-11 items-center rounded-md px-3 font-medium"
              >
                {labels.close}
              </button>
            </div>
            <iframe
              src={url}
              title={labels.frameTitle}
              sandbox={SANDBOX}
              referrerPolicy="strict-origin-when-cross-origin"
              onLoad={loaded}
              className="w-full flex-1 border-0 bg-white"
            />
            {phase === "failed" ? <div className="border-t px-3 py-2">{openLink}</div> : null}
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
