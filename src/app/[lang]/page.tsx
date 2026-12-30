import { notFound } from 'next/navigation';
import RichText from '@/components/RichText';
import { ButtonLink } from '@/components/ui/button';
import { getDictionary, hasLocale } from '@/lib/i18n';

const container = 'mx-auto max-w-content px-6';

// Esqueleto temporário das próximas seções.
function SectionPlaceholder({ id, title }: { id: string; title: string }) {
  return (
    <section id={id} className="scroll-mt-28 py-24">
      <div className={container}>
        <div className="flex items-center gap-6">
          <span aria-hidden className="h-px flex-1 bg-border-subtle" />
          <h2 className="font-mono text-sm text-text-secondary">{title}</h2>
          <span aria-hidden className="h-px flex-1 bg-border-subtle" />
        </div>
        <p className="mt-16 text-text-muted">Coming next</p>
      </div>
    </section>
  );
}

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
      <section id="top" className="scroll-mt-28 pb-24 pt-32 md:pt-40">
        <div className={container}>
          <p className="text-h3">
            <RichText value={t.hero.greeting} />
          </p>
          <p className="text-code-tag mt-4 inline-block rounded-sm border border-border-subtle bg-bg-glass px-3 py-2 text-text-secondary">
            {t.hero.role}_
          </p>
          <h1 className="text-hero mt-6 max-w-3xl">
            <RichText value={t.hero.title} />
          </h1>
          <ButtonLink href="#about" size="lg" className="mt-10">
            {t.hero.moreAboutMe}
          </ButtonLink>
        </div>
      </section>

      <SectionPlaceholder id="about" title={t.about.eyebrow} />
      <SectionPlaceholder id="what-i-do" title={t.whatIDo.eyebrow} />
      <SectionPlaceholder id="projects" title={t.projects.eyebrow} />
      <SectionPlaceholder id="contact" title={t.nav.contact} />
    </>
  );
}