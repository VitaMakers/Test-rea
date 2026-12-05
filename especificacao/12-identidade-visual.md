# Identidade visual da Virtù

Direção: **azul + branco + preto**. Sóbria, profissional, com o azul como cor de
ação e o preto/branco como base. Estes tokens já viram variáveis CSS no app.

## Paleta

### Azul (cor principal / ação)

| Token      | Hex       | Uso                               |
| ---------- | --------- | --------------------------------- |
| `blue-50`  | `#EFF4FF` | Fundo de destaque bem claro       |
| `blue-100` | `#DCE7FF` | Chips, badges claros              |
| `blue-200` | `#B9CEFF` | Bordas suaves                     |
| `blue-300` | `#8FB0FF` | Hover claro                       |
| `blue-400` | `#5B86F5` | Ícones, links                     |
| `blue-500` | `#2E5BE6` | **Cor primária** (botões, ação)   |
| `blue-600` | `#1E45C4` | Hover do botão primário           |
| `blue-700` | `#17357F` | Pressionado / texto sobre claro   |
| `blue-900` | `#0E2250` | Azul profundo, cabeçalhos escuros |

> Primária = `blue-500` (`#2E5BE6`). É o azul "da marca", vívido mas não neon.

### Preto / neutros

| Token     | Hex       | Uso                                           |
| --------- | --------- | --------------------------------------------- |
| `ink-900` | `#0B0D12` | **Preto da marca** (texto forte, modo escuro) |
| `ink-800` | `#151821` | Fundo escuro                                  |
| `ink-700` | `#232734` | Superfície escura / cartões                   |
| `ink-500` | `#5A6072` | Texto secundário                              |
| `ink-400` | `#8A90A2` | Texto auxiliar / placeholder                  |
| `ink-300` | `#C4C8D4` | Bordas                                        |
| `ink-200` | `#E3E6EE` | Divisores                                     |
| `ink-100` | `#F2F4F8` | Fundo de página (claro)                       |

### Branco

| Token   | Hex       | Uso                                          |
| ------- | --------- | -------------------------------------------- |
| `white` | `#FFFFFF` | Cartões, superfícies, texto sobre azul/preto |

### Cores de apoio (estados)

| Token     | Hex       | Uso                 |
| --------- | --------- | ------------------- |
| `success` | `#1E9E6A` | Aprovado, sucesso   |
| `warning` | `#D9922A` | Em revisão, atenção |
| `danger`  | `#D94848` | Reprovado, erro     |
| `info`    | `#2E5BE6` | Informação (= azul) |

## Papéis semânticos (o que o app usa)

| Papel               | Claro      | Escuro     |
| ------------------- | ---------- | ---------- |
| Fundo da página     | `ink-100`  | `ink-900`  |
| Superfície / cartão | `white`    | `ink-700`  |
| Texto principal     | `ink-900`  | `white`    |
| Texto secundário    | `ink-500`  | `ink-300`  |
| Borda / divisor     | `ink-200`  | `ink-700`  |
| Ação primária       | `blue-500` | `blue-400` |
| Hover da ação       | `blue-600` | `blue-300` |
| Link                | `blue-600` | `blue-300` |

O app nasce com **modo claro e escuro** desde o começo.

## Tipografia

- **Interface:** Inter (ou similar sem serifa, legível). Títulos em peso 600–700.
- **Números/dados** (analytics): usar a mesma, com tabular-nums para alinhar.

## Logo (direção, sem arte final ainda)

- Nome **Virtù** com o acento grave no "u" preservado (é a marca).
- Versão principal: preto sobre branco / branco sobre azul.
- Símbolo: inicial "V" ou um traço simples; **arte final a definir** (posso
  propor algumas opções depois ou você manda sua ideia).

## Tokens prontos para CSS

```css
:root {
  --blue-50: #eff4ff;
  --blue-100: #dce7ff;
  --blue-200: #b9ceff;
  --blue-300: #8fb0ff;
  --blue-400: #5b86f5;
  --blue-500: #2e5be6; /* primária */
  --blue-600: #1e45c4;
  --blue-700: #17357f;
  --blue-900: #0e2250;

  --ink-900: #0b0d12;
  --ink-800: #151821;
  --ink-700: #232734;
  --ink-500: #5a6072;
  --ink-400: #8a90a2;
  --ink-300: #c4c8d4;
  --ink-200: #e3e6ee;
  --ink-100: #f2f4f8;
  --white: #ffffff;

  --success: #1e9e6a;
  --warning: #d9922a;
  --danger: #d94848;

  /* papéis (claro) */
  --bg: var(--ink-100);
  --surface: var(--white);
  --text: var(--ink-900);
  --text-muted: var(--ink-500);
  --border: var(--ink-200);
  --primary: var(--blue-500);
  --primary-hover: var(--blue-600);
  --link: var(--blue-600);
}

:root[data-theme="dark"] {
  --bg: var(--ink-900);
  --surface: var(--ink-700);
  --text: var(--white);
  --text-muted: var(--ink-300);
  --border: var(--ink-700);
  --primary: var(--blue-400);
  --primary-hover: var(--blue-300);
  --link: var(--blue-300);
}
```

> Quando montarmos o repositório `virtu`, esses tokens entram no tema do app
> (CSS/Tailwind) e todas as telas saem já no azul/branco/preto.
