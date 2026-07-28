import { Text, StyleSheet } from "react-native";
import { GlassView } from "expo-glass-effect";

export default function PanelB() {
  return (
    <GlassView style={styles.panel} tintColor="rgba(175, 82, 222, 0.25)">
      <Text style={styles.title}>Panel B</Text>
      <Text style={styles.subtitle}>Bottom panel displays the alternative chord with on coming two chord</Text>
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
