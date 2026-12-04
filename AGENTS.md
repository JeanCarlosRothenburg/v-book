# Orientações para assistentes de IA

App Expo (React Native + Expo Router) em TypeScript. As telas ficam em `src/app/` e os componentes seguem atomic design em `src/components/` (`atoms`, `molecules`, `organisms`). Cores, espaçamentos e raios vêm de `src/constants/theme.ts`; para cores do tema claro/escuro use `useTheme()` de `@/hooks/use-theme`.

## Efeito liquid glass (`expo-glass-effect`)

O app usa o `expo-glass-effect` para dar o visual liquid glass do iOS 26 a elementos que flutuam sobre o conteúdo. Ao criar ou alterar um componente, avalie se ele se encaixa nos casos abaixo e, se fizer sentido, aplique o efeito sem esperar um pedido explícito. Use o átomo `GlassSurface` (`src/components/atoms/glass-surface.tsx`); exemplos de uso: `src/components/organisms/nav-bar.tsx` e `src/components/organisms/checkout-bar.tsx`.

### Quando usar

Em elementos que ficam por cima do conteúdo, com coisas rolando ou aparecendo por trás deles:

- barras de abas e de navegação (como a `nav-bar`);
- barras de ferramentas e cabeçalhos fixos sobre listas;
- botões flutuantes e botões de ícone sobrepostos ao conteúdo (como a engrenagem e o sino da `top-bar`, quando ficam fixos sobre a tela);
- controles sobrepostos, como barra de busca, chips de filtro ou controles do leitor, quando ficam fixos sobre o conteúdo.

### Quando não usar

- No próprio conteúdo: cards de livro, capas, itens de lista, blocos de texto, fundos de tela inteira.
- Em elementos que ficam sobre um fundo liso, sem nada passando por trás: o efeito não aparece e só gasta processamento.
- Vidro dentro de vidro (um `GlassSurface` ou `GlassView` dentro de outro). Para vários elementos de vidro lado a lado, agrupe com `GlassContainer`; a prop `spacing` define a distância em que eles se fundem.

### Como usar

- Use `GlassSurface` de `@/components/atoms/glass-surface` no lugar do `GlassView`. Ele aceita as mesmas props do `GlassView` e já faz duas coisas:
  - verifica `isLiquidGlassAvailable() && isGlassEffectAPIAvailable()`, que só retornam `true` no iOS 26 ou mais novo (no Android e na web o `GlassView` vira uma `View` comum, sem efeito nenhum);
  - sem o efeito, aplica fundo e borda do tema (`theme.backgroundElement` e `theme.border`), para funcionar no modo claro e no escuro; com o efeito, não põe `backgroundColor`, porque ele cobre o vidro.
- Não repita essa verificação em outros componentes nem use cor fixa como `"white"`. Se precisar de outro comportamento de reserva, mude o `GlassSurface` (ou acrescente uma prop a ele).
- Para dar cor ao vidro, use `tintColor`, não `backgroundColor`.
- Props do `GlassView` (também valem no `GlassSurface`):
  - `glassEffectStyle`: `"regular"` (padrão), `"clear"` (mais transparente, bom sobre imagens) ou `"none"`;
  - `isInteractive`: use em elementos tocáveis, como botões;
  - `tintColor`: cor aplicada ao vidro;
  - `colorScheme`: `"auto"` (padrão), `"light"` ou `"dark"`.
- Se o usuário ativou "Reduzir transparência" no iPhone, `isLiquidGlassAvailable()` continua `true`. Quando a legibilidade do componente depender da transparência, trate esse caso com `AccessibilityInfo.isReduceTransparencyEnabled()`.

Exemplo:

```tsx
import { StyleSheet } from "react-native";

import { GlassSurface } from "@/components/atoms/glass-surface";
import { Radius, Spacing } from "@/constants/theme";

export function FloatingBar({ children }: { children: React.ReactNode }) {
  return <GlassSurface style={styles.bar}>{children}</GlassSurface>;
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    padding: Spacing.one,
    borderRadius: Radius.full,
  },
});
```

### Como testar

O efeito só aparece num iPhone ou simulador com iOS 26 ou mais novo. Na web (`npm run web`) e no Android, confira se o fundo de reserva fica legível nos modos claro e escuro.
