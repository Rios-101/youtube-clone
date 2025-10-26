import * as React from "react";
import { View, Text, StyleSheet, Pressable, ScrollView } from "react-native";

const styles = StyleSheet.create({
  container: {
    width: 240,
    backgroundColor: "#ffffff",
    borderRightWidth: 1,
    borderRightColor: "#e5e5e5",
    height: "100%",
    zIndex: 0,
    position: "relative",
  },
  scrollContent: {
    paddingVertical: 12,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 24,
    cursor: "pointer",
  },
  menuItemHover: {
    backgroundColor: "#f2f2f2",
  },
  menuItemActive: {
    backgroundColor: "#f2f2f2",
  },
  menuIcon: {
    width: 24,
    height: 24,
    marginRight: 24,
    backgroundColor: "#909090",
    borderRadius: 2,
  },
  menuText: {
    fontSize: 14,
    fontWeight: "400",
    color: "#0f0f0f",
  },
  menuTextActive: {
    fontWeight: "500",
  },
  divider: {
    height: 1,
    backgroundColor: "#e5e5e5",
    marginVertical: 12,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "500",
    color: "#0f0f0f",
    paddingHorizontal: 24,
    paddingVertical: 8,
  },
});

interface MenuItem {
  id: string;
  label: string;
  icon?: string;
}

const mainMenuItems: MenuItem[] = [
  { id: "home", label: "Home" },
  { id: "explore", label: "Explore" },
  { id: "shorts", label: "Shorts" },
  { id: "subscriptions", label: "Subscriptions" },
];

const libraryMenuItems: MenuItem[] = [
  { id: "library", label: "Library" },
  { id: "history", label: "History" },
  { id: "your-videos", label: "Your videos" },
  { id: "watch-later", label: "Watch later" },
  { id: "liked", label: "Liked videos" },
];

const subscriptionItems: MenuItem[] = [
  { id: "sub1", label: "Channel 1" },
  { id: "sub2", label: "Channel 2" },
  { id: "sub3", label: "Channel 3" },
];

const Sidebar: React.FC = () => {
  const [activeItem, setActiveItem] = React.useState("home");
  const [hoveredItem, setHoveredItem] = React.useState<string | null>(null);

  const renderMenuItem = (item: MenuItem) => {
    const isActive = activeItem === item.id;
    const isHovered = hoveredItem === item.id;

    return (
      <Pressable
        key={item.id}
        onPress={() => setActiveItem(item.id)}
        onHoverIn={() => setHoveredItem(item.id)}
        onHoverOut={() => setHoveredItem(null)}
        style={[
          styles.menuItem,
          isHovered && styles.menuItemHover,
          isActive && styles.menuItemActive,
        ]}
      >
        <View style={styles.menuIcon} />
        <Text style={[styles.menuText, isActive && styles.menuTextActive]}>
          {item.label}
        </Text>
      </Pressable>
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {mainMenuItems.map(renderMenuItem)}

        <View style={styles.divider} />

        {libraryMenuItems.map(renderMenuItem)}

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>Subscriptions</Text>
        {subscriptionItems.map(renderMenuItem)}
      </ScrollView>
    </View>
  );
};

export default Sidebar;
