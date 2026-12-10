# Portfólio — Jorge

Portfólio pessoal em **React + TypeScript (Vite)** com fundo de partículas interativo (tsparticles).

## Rodar localmente

```bash
npm install
npm run dev
```

Abra o endereço que o Vite mostrar (geralmente http://localhost:5173).

## Build de produção

```bash
npm run build      # gera a pasta dist/
npm run preview    # testa o build localmente
```

## Onde editar

- **`src/data/profile.ts`** → todo o conteúdo: textos do "Sobre", skills, projetos e links de contato. É o único arquivo que você precisa mexer para personalizar.
  - ⚠️ Troque os placeholders: `email` e o link do `linkedin`.
- **`src/components/ParticlesBackground.tsx`** → o efeito de partículas. Para mudar a cor, edite `color` e `links.color`. Para pontos invisíveis (só as linhas, estilo "teia"), coloque `size: { value: 0 }`.
- **`src/index.css`** → cores e layout. A cor de destaque (cinza-azulado) está na variável `--accent` (e `--accent-soft`) no topo do arquivo; o fundo é preto puro.

## Publicar de graça

Depois do `npm run build`, você pode subir a pasta `dist/` no **GitHub Pages**, **Netlify** ou **Vercel**. Qualquer um dos três hospeda React estático sem custo.

## Stack

- React 18 + TypeScript
- Vite
- @tsparticles/react
