import { Text, StyleSheet } from "react-native";
import { GlassView } from "expo-glass-effect";

export default function PanelA() {
  return (
    <GlassView style={styles.panel} tintColor="rgba(0, 122, 255, 0.25)">
      <Text style={styles.title}>Panel A</Text>
      <Text></Text>
      <Text style={styles.subtitle}>Top panel displays the original chord, with on coming two chords</Text>
    </GlassView>
  );
}

const styles = StyleSheet.create({
  panel: {
    width: "95%",
    paddingVertical: 32,
    paddingHorizontal: 24,
    borderRadius: 20,
    alignItems: "center",
    gap: 8,
    overflow: "hidden",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#ffffff",
  },
  subtitle: {
    fontSize: 15,
    color: "rgba(255,255,255,0.8)",
  },
});
