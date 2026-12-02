import { Image, StyleSheet, Text, useWindowDimensions, View, type ViewStyle } from "react-native";

/**
 * Base visual dos conteúdos dinâmicos: estilo de telejornal, não de "card" de app.
 * Foto inteira escurecida da esquerda para a direita, texto alinhado à esquerda,
 * uma faixa com a cor do conteúdo marcando o assunto. Sem emoji, sem vidro fosco.
 * A prévia do painel (widget-preview.tsx) segue a mesma receita.
 */

export function useScale() {
  const { width, height } = useWindowDimensions();
  // Base 1080p deitado; a moldura vertical gira a tela, então usamos o menor lado.
  return Math.min(width, height) / 1080;
}

const SCRIM_BANDS = 14;

export function Frame({
  background,
  image,
  children,
  align = "bottom",
  style
}: {
  background: string;
  image?: string | null;
  children: React.ReactNode;
  /** "bottom": texto no terço de baixo (padrão). "center": centralizado na vertical. */
  align?: "bottom" | "center";
  style?: ViewStyle;
}) {
  const scale = useScale();
  return (
    <View style={[styles.frame, { backgroundColor: image ? "#0b0b0c" : background }]}>
      {image ? (
        <>
          <Image fadeDuration={0} resizeMethod="resize" resizeMode="cover" source={{ uri: image }} style={StyleSheet.absoluteFill} />
          <View style={[StyleSheet.absoluteFill, { backgroundColor: "rgba(0,0,0,0.38)" }]} />
          {/* Degradê feito de faixas: escuro à esquerda (onde fica o texto), foto aparecendo à direita. */}
          <View style={[StyleSheet.absoluteFill, styles.row]}>
            {Array.from({ length: SCRIM_BANDS }, (_, index) => (
              <View key={index} style={{ backgroundColor: "#000", flex: 1, opacity: Math.max(0, 0.5 - (index / SCRIM_BANDS) * 0.6) }} />
            ))}
          </View>
        </>
      ) : null}
      <View
        style={[
          styles.content,
          { justifyContent: align === "bottom" ? "flex-end" : "center", paddingBottom: (align === "bottom" ? 110 : 80) * scale, paddingHorizontal: 110 * scale, paddingTop: 80 * scale },
          style
        ]}
      >
        {children}
      </View>
    </View>
  );
}

/** Rótulo do assunto: bloco sólido na cor do conteúdo, como tarja de telejornal. */
export function Kicker({ label, accent, color }: { label: string; accent: string; color: string }) {
  const scale = useScale();
  return (
    <View style={[styles.row, { marginBottom: 34 * scale }]}>
      <View style={{ backgroundColor: accent, paddingHorizontal: 22 * scale, paddingVertical: 10 * scale }}>
        <Text style={{ color, fontSize: 34 * scale, fontWeight: "700", letterSpacing: 0.5 * scale }}>{label}</Text>
      </View>
    </View>
  );
}

/** Linha fina entre itens de lista (no lugar dos cartões translúcidos). */
export function Rule({ color }: { color: string }) {
  const scale = useScale();
  return <View style={{ backgroundColor: color, height: Math.max(1, 2 * scale), opacity: 0.25 }} />;
}

/** Fonte serifada do Android: dá cara de editorial nas citações. */
export const SERIF = "serif";

/** Cor de destaque legível: com foto, a cor do conteúdo; sem foto (fundo já é a cor), um tom escuro por cima. */
export function accentFor(background: string, hasImage: boolean) {
  return hasImage ? background : "rgba(0,0,0,0.35)";
}

const styles = StyleSheet.create({
  content: {
    alignItems: "flex-start",
    flex: 1
  },
  frame: {
    flex: 1,
    overflow: "hidden"
  },
  row: {
    alignItems: "center",
    flexDirection: "row"
  }
});
