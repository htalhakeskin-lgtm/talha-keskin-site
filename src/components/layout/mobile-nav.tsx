"use client";

import { type ComponentProps, useEffect, useRef } from "react";

import { Link, usePathname } from "@/i18n/navigation";

/**
 * Mobile menu that works before hydration and without JavaScript (07-mobil §4, MB-06):
 * the HTML popover API opens and closes it natively (Esc and outside tap included).
 * JavaScript only adds one thing: closing the menu after a client-side navigation, because the
 * layout (and the open popover) survives it. Shown below `lg`; desktop gets an inline list.
 * Strings arrive as props so the client bundle carries no message catalogue.
 */

export type NavItem = { href: ComponentProps<typeof Link>["href"]; label: string; key: string };

const MENU_ID = "ana-menu";

type Props = {
  items: readonly NavItem[];
  labels: { menu: string; close: string; nav: string };
  children?: React.ReactNode; // extra rows (language switcher)
};

export function MobileNav({ items, labels, children }: Props) {
  const pathname = usePathname();
  const menu = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = menu.current;
    if (element?.matches(":popover-open")) element.hidePopover();
  }, [pathname]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        popoverTarget={MENU_ID}
        className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-md px-3 font-medium"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
        </svg>
        {labels.menu}
      </button>
      <nav
        id={MENU_ID}
        ref={menu}
        popover="auto"
        aria-label={labels.nav}
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-background p-4 text-foreground backdrop:bg-black/40"
      >
        <div className="flex justify-end">
          <button
            type="button"
            popoverTarget={MENU_ID}
            popoverTargetAction="hide"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md px-3 font-medium"
          >
            {labels.close}
          </button>
        </div>
        <ul className="mt-4 flex flex-col border-t">
          {items.map((item) => (
            <li key={item.key} className="border-b">
              <Link
                href={item.href}
                aria-current={
                  typeof item.href === "string" && pathname === item.href ? "page" : undefined
                }
                className="block min-h-11 py-3 text-lg"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        {children ? <div className="mt-6">{children}</div> : null}
      </nav>
    </div>
  );
}
