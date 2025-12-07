import { atomWithStorage } from "jotai/utils";

export type Language = "en" | "th";

export const LANGUAGE_STORAGE_KEY = "inazuma-guide.language";

export const languageAtom = atomWithStorage<Language>(LANGUAGE_STORAGE_KEY, "en");
