import {
  ActivityIndicator,
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Color } from "expo-router";
import { Image } from "expo-image";
import { useSearch } from "@/hooks/useSearch";
import { useYouTubeSearch } from "@/hooks/useYouTubeSearch";
import type { YouTubeVideo } from "@/types/youtube";
import { router } from "expo-router";

const colors = {
  systemBackground: Platform.select({
    ios: Color.ios.systemBackground,
    default: "#ffffff",
  })!,
  secondarySystemBackground: Platform.select({
    ios: Color.ios.secondarySystemBackground,
    default: "#f2f2f7",
  })!,
  label: Platform.select({
    ios: Color.ios.label,
    default: "#000000",
  })!,
  secondaryLabel: Platform.select({
    ios: Color.ios.secondaryLabel,
    default: "#3c3c43",
  })!,
  separator: Platform.select({
    ios: Color.ios.separator,
    default: "#c6c6c8",
  })!,
};

function VideoRow({ item }: { item: YouTubeVideo }) {
  return (
    <TouchableOpacity style={styles.row} onPress={() => {
      router.push(`/chordViewer?videoId=${item.id}`);
      }}>
      <Image source={{ uri: item.thumbnailUrl }} style={styles.thumbnail} />
      <View style={styles.rowText}>
        <Text style={[styles.title, { color: colors.label }]} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={[styles.channel, { color: colors.secondaryLabel }]} numberOfLines={1}>
          {item.channelTitle}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

export default function HomeScreen() {
  const search = useSearch({ placeholder: "Search songs on YouTube" });
  const { videos, loading, error } = useYouTubeSearch(search);

  return (
    search?.length > 0 ? (
      <View style={styles.centered}>
        <Text style={[styles.emptyText, { color: colors.secondaryLabel }]}>
          Search for a song to get started
        </Text>
      </View>
    ) : (
        (<FlatList
      contentInsetAdjustmentBehavior="automatic"
      style={{ backgroundColor: colors.systemBackground }}
      contentContainerStyle={styles.content}
      data={videos}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <VideoRow item={item} />}
      ItemSeparatorComponent={() => (
        <View style={[styles.separator, { backgroundColor: colors.separator }]} />
      )}
      ListEmptyComponent={() => {
        if (loading) {
          return (
            <View style={styles.centered}>
              <ActivityIndicator />
            </View>
          );
        }

        if (error) {
          return (
            <View style={styles.centered}>
              <Text style={[styles.emptyText, { color: colors.secondaryLabel }]}>
                {error}
              </Text>
            </View>
          );
        }

        if (search.trim().length >= 2) {
          return (
            <View style={styles.centered}>
              <Text style={[styles.emptyText, { color: colors.secondaryLabel }]}>
                No music videos found for "{search.trim()}"
              </Text>
            </View>
          );
        }

        return (
          <View style={styles.centered}>
            <Text style={[styles.emptyText, { color: colors.secondaryLabel }]}>
              Search for a song to get started
            </Text>
          </View>
        );
      }}
    />
    )
  )
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: 24,
    flexGrow: 1,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  thumbnail: {
    width: 88,
    height: 50,
    borderRadius: 8,
    backgroundColor: "#d1d1d6",
  },
  rowText: {
    flex: 1,
    gap: 4,
  },
  title: {
    fontSize: 15,
    fontWeight: "600",
  },
  channel: {
    fontSize: 13,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    marginLeft: 116,
  },
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingTop: 48,
  },
  emptyText: {
    fontSize: 15,
    textAlign: "center",
  },
});
