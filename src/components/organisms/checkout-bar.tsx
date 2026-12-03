import { StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/components/atoms/button";
import { GlassSurface } from "@/components/atoms/glass-surface";
import { Radius, Spacing } from "@/constants/theme";

type Props = {
  onConfirmar: () => void;
};

// Barra fixa no rodapé da tela Finalizar compra com o botão "Confirmar compra".
// O total fica só no resumo do pedido, acima.
// Flutua sobre a lista, por isso usa liquid glass (GlassSurface, ver AGENTS.md).
export function CheckoutBar({ onConfirmar }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <GlassSurface style={[styles.barra, { bottom: insets.bottom + Spacing.three }]}>
      <Button rotulo="Confirmar compra" onPress={onConfirmar} />
    </GlassSurface>
  );
}

const styles = StyleSheet.create({
  barra: {
    position: "absolute",
    left: Spacing.three,
    right: Spacing.three,
    padding: Spacing.two,
    // raio do botão + espaço interno, para as curvas ficarem paralelas
    borderRadius: Radius.large + Spacing.two,
  },
});
