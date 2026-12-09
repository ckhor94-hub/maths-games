import type { Lang } from '../lib/i18n';

/** English only: there is no language selector. Kept as a no-op for compatibility. */
export default function LangSwitch(_props: { lang: Lang; onChange: (l: Lang) => void; label: string }) {
  return null;
}
