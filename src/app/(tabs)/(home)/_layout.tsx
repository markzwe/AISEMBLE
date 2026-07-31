import { Stack } from "expo-router";

export default function HomeLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: "AISEMBLE",
          headerShown: false
        }}
      />
      <Stack.Screen name="chordViewer" options={{ title: "Chords" }} />
    </Stack>
  );
}
