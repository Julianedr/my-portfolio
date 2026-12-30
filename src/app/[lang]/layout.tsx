import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Inter, JetBrains_Mono, Sora } from 'next/font/google';
import { Topbar } from '@/components/layout/topbar';
import LanguageSwitch from '@/components/ui/LanguageSwitch';
import { site } from '@/content/site';
import { getDictionary, hasLocale, locales } from '@/lib/i18n';
import '../globals.css';

// Fontes do design (Figma): Sora (títulos), Inter (texto), JetBrains Mono (tags/código).
const sora = Sora({ subsets: ['latin'], variable: '--font-sora', display: 'swap' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

type Props = { params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = await getDictionary(lang);
  return {
    title: t.meta.title,
    description: t.meta.description,
    alternates: { languages: { en: '/en', 'pt-BR': '/pt' } },
  };
}

export default async function RootLayout({
  children,
  params,
}: Props & { children: React.ReactNode }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = await getDictionary(lang);

  return (
    <html
      lang={lang === 'pt' ? 'pt-BR' : 'en'}
      className={`${sora.variable} ${inter.variable} ${jetbrains.variable}`}
      data-scroll-behavior="smooth"
    >
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-60 focus:rounded-full focus:bg-bg-elevated focus:px-4 focus:py-2 focus:text-sm"
        >
          {t.nav.skipLink}
        </a>

        <Topbar
          t={t.nav}
          languageSwitch={<LanguageSwitch current={lang} label={t.nav.language} />}
        />

        <main id="main">{children}</main>

        <footer className="mx-auto max-w-content px-6 py-8 text-body-sm text-text-muted">
          © 2026 {site.name}
        </footer>
      </body>
    </html>
  );
}