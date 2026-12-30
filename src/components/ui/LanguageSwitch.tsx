'use client';

import { usePathname, useRouter } from 'next/navigation';
import { locales, type Locale } from '@/lib/i18n';

// Troca de idioma: guarda a escolha num cookie (para o proxy lembrar)
// e abre a mesma página no outro idioma.
export default function LanguageSwitch({
  current,
  label,
}: {
  current: Locale;
  label: string;
}) {
  const pathname = usePathname();
  const router = useRouter();

  function choose(lang: Locale) {
    document.cookie = `lang=${lang}; path=/; max-age=31536000; samesite=lax`;
    const rest = pathname.replace(/^\/(en|pt)/, '');
    router.push(`/${lang}${rest}`);
  }

  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex rounded-full border border-border-subtle bg-bg-glass p-1"
    >
      {locales.map((lang) => (
        <button
          key={lang}
          type="button"
          onClick={() => choose(lang)}
          aria-pressed={lang === current}
          className={`text-code-tag rounded-full px-3 py-1 uppercase transition-colors ${
            lang === current
              ? 'bg-accent-primary-subtle text-text-primary'
              : 'text-text-muted hover:text-text-primary'
          }`}
        >
          {lang}
        </button>
      ))}
    </div>
  );
}
