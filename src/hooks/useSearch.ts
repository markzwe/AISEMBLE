import { SetStateAction, useEffect, useState } from "react";
import { useNavigation } from "expo-router";

type UseSearchOptions = {
  placeholder?: string;
  hideWhenScrolling?: boolean;
};

export function useSearch({
  placeholder = "Search",
  hideWhenScrolling = true,
}: UseSearchOptions = {}) {
  const [search, setSearch] = useState("");
  const navigation = useNavigation();

  useEffect(() => {
    navigation.setOptions({
      headerShown: true,
      headerSearchBarOptions: {
        placeholder,
        autoCapitalize: "none",
        hideWhenScrolling,
        allowToolbarIntegration: true,
        onChangeText(event: { nativeEvent: { text: SetStateAction<string>; }; }) {
          setSearch(event.nativeEvent.text);
        },
        onSearchButtonPress(event: { nativeEvent: { text: SetStateAction<string>; }; }) {
          setSearch(event.nativeEvent.text);
        },
        onCancelButtonPress() {
          setSearch("");
        },
      },
    });
  }, [navigation, placeholder, hideWhenScrolling]);

  return search;
}
