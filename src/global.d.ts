import type messages from "../messages/tr.json";
import type { routing } from "./i18n/routing";

// Type-safe message keys and locales (PLAN.md §5.2 step 8): a missing or misspelled key fails
// the type check.
declare module "next-intl" {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: typeof messages;
  }
}
