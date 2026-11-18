// Decide o idioma de quem acessa "/" e redireciona para /en ou /pt.
// Ordem: 1) escolha salva (cookie "lang")  2) idioma do navegador  3) inglês.
//
// ATENÇÃO: este arquivo vale para Next.js 16 ou superior (proxy.ts).
// Se o seu package.json tiver "next" na versão 15 ou menor, renomeie este
// arquivo para middleware.ts e troque "export function proxy" por
// "export function middleware".

import { NextResponse, type NextRequest } from 'next/server';
import { defaultLocale, hasLocale, locales, type Locale } from '@/lib/i18n';

const COOKIE = 'lang';

function fromAcceptLanguage(header: string | null): Locale {
  if (!header) return defaultLocale;
  const prefs = header
    .split(',')
    .map((part) => {
      const [tag, q] = part.trim().split(';q=');
      return { lang: tag.toLowerCase().split('-')[0], q: q ? parseFloat(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);
  for (const p of prefs) {
    if (hasLocale(p.lang)) return p.lang;
  }
  return defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const alreadyLocalized = locales.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`),
  );
  if (alreadyLocalized) return NextResponse.next();

  const saved = request.cookies.get(COOKIE)?.value ?? '';
  const locale = hasLocale(saved)
    ? saved
    : fromAcceptLanguage(request.headers.get('accept-language'));

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === '/' ? '' : pathname}`;
  const response = NextResponse.redirect(url);
  response.headers.set('Vary', 'Accept-Language, Cookie');
  return response;
}

export const config = {
  // Ignora arquivos (qualquer caminho com ponto), _next e api.
  matcher: ['/((?!_next|api|.*\\..*).*)'],
};
