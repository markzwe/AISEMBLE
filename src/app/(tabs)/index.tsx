import { View, StyleSheet, ImageBackground } from "react-native";
import { GlassContainer } from "expo-glass-effect";
import PanelA from "@/components/modal-a";
import PanelB from "@/components/modal-b";

export default function HomeScreen() {
  return (
    <ImageBackground
      source={{ uri: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800" }}
      style={styles.background}
      blurRadius={0}
    >
      <View style={styles.overlay} />
      <GlassContainer style={styles.content}>
        <PanelA />
        <PanelB />
      </GlassContainer>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(80, 40, 160, 0.55)",
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 24,
  },
});
