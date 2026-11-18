# Portfólio — Juliane Rodrigues · starter (Fase 1 e 2)

Este pacote traz a **base do site**: idioma (PT/EN), conteúdo extraído do Figma,
tokens de design e uma página inicial provisória para provar que tudo funciona.
Ele foi feito para ser copiado **por cima** do projeto que você já criou com
`create-next-app`.

## O que vem dentro

```
src/
├─ proxy.ts                  ← escolhe o idioma ao abrir "/" (cookie > navegador > inglês)
├─ lib/i18n.ts               ← lista de idiomas e carregamento dos textos
├─ content/                  ← AQUI VOCÊ EDITA OS TEXTOS
│  ├─ site.ts                # e-mail, WhatsApp, LinkedIn, CVs, cidade
│  ├─ en.ts                  # todos os textos em inglês
│  ├─ pt.ts                  # todos os textos em português
│  ├─ projects.ts            # os 3 projetos (EN/PT), com placeholders
│  └─ types.ts               # "molde" dos textos (avisa se faltar algo)
├─ components/
│  ├─ RichText.tsx           # texto com pedaços coloridos
│  └─ LanguageSwitch.tsx     # botão EN | PT
└─ app/
   ├─ globals.css            ← TOKENS DO FIGMA (cores, fontes, raios, estilos de texto)
   └─ [lang]/
      ├─ layout.tsx          # fontes Sora, Inter e JetBrains Mono + idioma da página
      └─ page.tsx            # página inicial provisória
```

## Como aplicar no seu projeto (passo a passo)

1. **Pare o servidor** (`Ctrl + C` no terminal).
2. No seu projeto, **apague** `src/app/page.tsx` e `src/app/layout.tsx`
   (os que o `create-next-app` criou). Se o seu projeto **não** tem a pasta `src/`,
   me avise antes de continuar.
3. **Copie** o conteúdo da pasta `src/` deste pacote para dentro de `src/` do seu projeto.
   Aceite **substituir** o `src/app/globals.css`. (No VS Code, arrastar e soltar funciona.)
4. Abra o `package.json` e confira duas versões:
   - **`next` 16 ou maior** → o arquivo `src/proxy.ts` já está certo.
     Se for **15 ou menor**, renomeie para `src/middleware.ts` e troque
     `export function proxy` por `export function middleware`.
   - **`tailwindcss` 4 ou maior** (o `globals.css` antigo começava com
     `@import "tailwindcss";`). Se for a versão 3, me avise.
5. Rode `npm run dev` e abra `http://localhost:3000`.
   - O endereço deve virar `/pt` ou `/en` sozinho, conforme o idioma do navegador.
   - O botão **EN | PT** no topo troca de idioma e lembra a escolha.
   - Você deve ver o Hero com fundo escuro, fontes do Figma e o gradiente da marca.
6. Faça o commit e o push. Se o repositório já está conectado à Vercel, o deploy sai sozinho.

## Onde editar o quê

| Quero mudar… | Edite… |
|---|---|
| Um texto (EN ou PT) | `src/content/en.ts` ou `src/content/pt.ts` |
| E-mail, WhatsApp, LinkedIn, endereço dos CVs | `src/content/site.ts` |
| Conteúdo dos projetos | `src/content/projects.ts` |
| Uma cor, raio ou tamanho de fonte | `src/app/globals.css` |
| Cor de uma palavra destacada num título | o `tone` do trecho no `en.ts` / `pt.ts` (`pink`, `violet`, `cyan`, `brand`, `strong`) |
| Adicionar um projeto | copie um bloco em `projects.ts` (e o card aparece sozinho quando a seção existir) |

Se você esquecer de traduzir algo, o VS Code mostra um **erro vermelho** no `pt.ts`.

## Arquivos que você precisa colocar em `public/`

- `cv-en.pdf` e `cv-pt.pdf` (nomes exatos, ou ajuste em `site.ts`)
- depois: foto de perfil e as imagens dos projetos

## Pendências detectadas no Figma (revisar quando puder)

- **High school:** o nome da instituição ainda está como "Institution name" (também no PT).
- **"IA & Design"** (card UI Design & Prototyping): em português "IA" lembra
  Inteligência Artificial. Confirme se quer dizer Arquitetura da Informação.
- **Tag "Empathy Mapping"** estava duplicada no card Discovery; no código ficou uma só.
- **Tags de tipo dos cards de projeto:** os 3 dizem "App mobile". No código, Café Poético
  e Barber estão como **Website** (são sites). Ajuste no Figma se concordar.
- "Power Point" virou **PowerPoint** (grafia oficial) na faixa de ferramentas.
- Ícone da Navbar: o texto `keyboard_arrow_down` é o nome de um ícone, não um texto.
- O botão "email" do Hero parece ser um ícone: no código ele usará o e-mail do `site.ts`.

## Se algo der errado

- **"Module not found: @/..."** → confira se o `tsconfig.json` tem
  `"paths": { "@/*": ["./src/*"] }` (o `create-next-app --src-dir` já cria isso).
- **Classes do Tailwind sem efeito** → confira se o `globals.css` começa com
  `@import "tailwindcss";` e se o arquivo foi realmente substituído.
- **Erro de fonte (`next/font`)** → é preciso internet na primeira execução.
- **Qualquer erro vermelho no terminal** → copie a mensagem inteira e me envie.
