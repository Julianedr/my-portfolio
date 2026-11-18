import { notFound } from 'next/navigation';
import RichText from '@/components/RichText';
import LanguageSwitch from '@/components/LanguageSwitch';
import { site } from '@/content/site';
import { getDictionary, hasLocale } from '@/lib/i18n';

// Página inicial provisória (Fase 1): só prova que idioma, fontes e tokens funcionam.
// As seções reais (Hero, About, What I do, Projects, Contact) entram nas próximas etapas.

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = await getDictionary(lang);

  return (
    <>
      <header className="mx-auto flex max-w-content items-center justify-between px-6 py-6">
        <span className="text-h4">{site.name}</span>
        <LanguageSwitch current={lang} label={t.nav.language} />
      </header>

      <main className="mx-auto max-w-content px-6 pb-24 pt-16 md:pt-24">
        <p className="text-h3">
          <RichText value={t.hero.greeting} />
        </p>
        <p className="text-code-tag mt-4 inline-block rounded-sm border border-border-subtle bg-bg-glass px-3 py-2 text-text-secondary">
          {t.hero.role}_
        </p>
        <h1 className="text-hero mt-6 max-w-3xl">
          <RichText value={t.hero.title} />
        </h1>
        <a
          href="#about"
          className="gradient-bg text-label-button mt-10 inline-flex rounded-full px-6 py-3 text-text-on-accent transition-shadow hover:shadow-glow-violet"
        >
          {t.hero.moreAboutMe}
        </a>
      </main>

      <footer className="mx-auto max-w-content px-6 py-8 text-body-sm text-text-muted">
        © {new Date().getFullYear()} {site.name} · {t.footer.role} · {site.location[lang]}
      </footer>
    </>
  );
}
