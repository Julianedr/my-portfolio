import type { Rich, Tone } from '@/content/types';

// Desenha textos com pedaços coloridos (ver "Rich" em content/types.ts).
// Para mudar uma cor, troque a classe da linha correspondente.
const toneClass: Record<Tone, string> = {
  pink: 'text-accent-tertiary',
  violet: 'text-text-violet',
  cyan: 'text-accent-secondary',
  brand: 'gradient-text',
  strong: 'font-semibold text-text-primary',
};

export default function RichText({ value }: { value: Rich }) {
  return (
    <>
      {value.map((segment, i) =>
        typeof segment === 'string' ? (
          <span key={i}>{segment}</span>
        ) : (
          <span key={i} className={toneClass[segment.tone]}>
            {segment.text}
          </span>
        ),
      )}
    </>
  );
}
