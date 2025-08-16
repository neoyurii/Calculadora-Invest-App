import { Pressable, StyleSheet, Text } from "react-native";
import { useNavigation } from "./useNavigation";
import { Pages } from "./PageFactory";

export default function NavigationTab({ label, id}: { label: string; id: Pages }) {
    const {currentPage, changePage} = useNavigation()
  return (
    <Pressable
      style={[styles.tabs, currentPage === id ? styles.tabActivate : '']}
      onPress={() => changePage(id)}
    >
      <Text>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tabs: {
    flex: 1,
    color: '#585858ff',
    alignItems: 'center',
  },
  tabActivate: {
    color: '#00CC00',
    backgroundColor: "#000"
  },
});