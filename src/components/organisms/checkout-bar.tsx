import { StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/components/atoms/button";
import { GlassSurface } from "@/components/atoms/glass-surface";
import { ThemedText } from "@/components/atoms/themed-text";
import { Radius, Spacing } from "@/constants/theme";

type Props = {
  onConfirmar: () => void;
  enviando?: boolean; // enquanto a compra é gravada, o botão fica desabilitado
  erro?: string; // mensagem mostrada acima do botão quando a compra falha
};

// Barra fixa no rodapé da tela Finalizar compra com o botão "Confirmar compra".
// O total fica só no resumo do pedido, acima. A mensagem de erro fica aqui na barra
// para aparecer em qualquer ponto da rolagem.
// Flutua sobre a lista, por isso usa liquid glass (GlassSurface, ver AGENTS.md).
export function CheckoutBar({ onConfirmar, enviando = false, erro }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <GlassSurface style={[styles.barra, { bottom: insets.bottom + Spacing.three }]}>
      {erro && (
        <ThemedText type="small" accessibilityRole="alert" style={styles.erro}>
          {erro}
        </ThemedText>
      )}
      <Button
        rotulo={enviando ? "Confirmando…" : "Confirmar compra"}
        onPress={onConfirmar}
        desabilitado={enviando}
      />
    </GlassSurface>
  );
}

const styles = StyleSheet.create({
  barra: {
    position: "absolute",
    left: Spacing.three,
    right: Spacing.three,
    gap: Spacing.two,
    padding: Spacing.two,
    // raio do botão + espaço interno, para as curvas ficarem paralelas
    borderRadius: Radius.large + Spacing.two,
  },
  erro: {
    textAlign: "center",
    paddingHorizontal: Spacing.two,
    paddingTop: Spacing.one,
  },
});
