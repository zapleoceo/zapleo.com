import type { Locale } from "@/i18n/config";
import { en } from "./home.en";
import { ru } from "./home.ru";
import { uk } from "./home.uk";
import type { HomeCopy } from "./types";

export const HOME_COPY: Record<Locale, HomeCopy> = { en, ru, uk };
export type { HomeCopy } from "./types";
