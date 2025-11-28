import i18n from "i18n-js"
import { en, fr } from "./localizations"
i18n.fallbacks = true;
i18n.translations = { en, fr };

export const t = i18n.t;
export default i18n;