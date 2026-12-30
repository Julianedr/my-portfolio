"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import { site } from "@/content/site";
import type { Dictionary } from "@/content/types";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";

const sectionIds = ["top", ...site.nav.map((item) => item.id)];

type Props = {
  t: Dictionary["nav"];
  languageSwitch?: ReactNode;
};

export function Topbar({ t, languageSwitch }: Props) {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4 sm:top-6 sm:px-8">
      <div className="mx-auto max-w-1076px">
        <nav
          aria-label="Main"
          className="glass backdrop-blur-[var(--blur-glass)] flex items-center justify-between gap-4 rounded-full px-4 py-3 sm:px-6"
        >
          <a href="#top" aria-label={t.backToTop} className="flex items-center gap-2 rounded-full">
            <span aria-hidden className="size-3 rounded-full bg-brand" />
            <span className="font-display text-xl font-semibold">{site.name}</span>
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            {site.nav.map(({ id, key }) => {
              const isActive = active === id;
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "relative py-1 text-sm font-medium transition-colors hover:text-text-primary",
                      isActive ? "text-text-primary" : "text-text-secondary",
                      isActive &&
                        "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-brand",
                    )}
                  >
                    {t[key]}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="hidden items-center gap-3 md:flex">
            {languageSwitch}
            <ButtonLink href="#contact">{t.cta}</ButtonLink>
          </div>

          <Button
            variant="secondary"
            className="md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? t.close : t.menu}
          </Button>
        </nav>

        {open && (
          <div id="mobile-menu" className="glass mt-2 rounded-3xl p-4 md:hidden">
            <ul className="flex flex-col gap-1">
              {site.nav.map(({ id, key }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    aria-current={active === id ? "location" : undefined}
                    className={cn(
                      "block rounded-xl px-3 py-3 text-base font-medium hover:bg-bg-hover",
                      active === id ? "text-text-primary" : "text-text-secondary",
                    )}
                  >
                    {t[key]}
                  </a>
                </li>
              ))}
            </ul>
            {languageSwitch && <div className="mt-3 px-3">{languageSwitch}</div>}
            <ButtonLink href="#contact" size="lg" className="mt-3 w-full" onClick={() => setOpen(false)}>
              {t.cta}
            </ButtonLink>
          </div>
        )}
      </div>
    </header>
  );
}