import {
  GlassView,
  isGlassEffectAPIAvailable,
  isLiquidGlassAvailable,
  type GlassViewProps,
} from "expo-glass-effect";

import { useTheme } from "@/hooks/use-theme";

// Superfície de vidro (liquid glass do iOS 26) para elementos que flutuam sobre o conteúdo,
// como a barra de abas e a barra de Finalizar compra. Ver AGENTS.md.
// Sem o efeito (iOS mais antigo, Android e web), usa o fundo e a borda do tema, para
// continuar legível nos modos claro e escuro. Com o efeito, não põe fundo: ele cobriria o vidro.
export function GlassSurface({ style, ...props }: GlassViewProps) {
  const theme = useTheme();
  const glassDisponivel = isLiquidGlassAvailable() && isGlassEffectAPIAvailable();

  return (
    <GlassView
      {...props}
      style={[
        style,
        !glassDisponivel && {
          backgroundColor: theme.backgroundElement,
          borderColor: theme.border,
          borderWidth: 1,
        },
      ]}
    />
  );
}
