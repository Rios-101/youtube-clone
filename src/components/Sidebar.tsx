import * as React from "react";
import { View, Text, StyleSheet, Pressable, ScrollView, Modal } from "react-native";
import {
  IoHome,
  IoPersonOutline
} from "react-icons/io5";
import {
  MdSubscriptions,
  MdHistory,
  MdPlaylistPlay,
  MdVideoLibrary,
  MdWatchLater,
  MdThumbUpAlt,
  MdDownload
} from "react-icons/md";
import { SiYoutubeshorts } from "react-icons/si";
import { useSidebar } from "../context/SidebarContext";
import { useResponsive } from "../hooks/useResponsive";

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
    justifyContent: "center",
    alignItems: "center",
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
  mobileDrawer: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    zIndex: 1000,
  },
  overlay: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    zIndex: 999,
  },
  hidden: {
    display: "none",
  },
});

interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

const mainMenuItems: MenuItem[] = [
  // @ts-ignore - react-icons type issue
  { id: "home", label: "Home", icon: <IoHome size={24} color="#030303" /> },
  // @ts-ignore - react-icons type issue
  { id: "shorts", label: "Shorts", icon: <SiYoutubeshorts size={24} color="#030303" /> },
  // @ts-ignore - react-icons type issue
  { id: "subscriptions", label: "Subscriptions", icon: <MdSubscriptions size={24} color="#030303" /> },
];

const libraryMenuItems: MenuItem[] = [
  // @ts-ignore - react-icons type issue
  { id: "you", label: "You", icon: <IoPersonOutline size={24} color="#030303" /> },
  // @ts-ignore - react-icons type issue
  { id: "history", label: "History", icon: <MdHistory size={24} color="#030303" /> },
  // @ts-ignore - react-icons type issue
  { id: "playlists", label: "Playlists", icon: <MdPlaylistPlay size={24} color="#030303" /> },
  // @ts-ignore - react-icons type issue
  { id: "your-videos", label: "Your videos", icon: <MdVideoLibrary size={24} color="#030303" /> },
  // @ts-ignore - react-icons type issue
  { id: "watch-later", label: "Watch later", icon: <MdWatchLater size={24} color="#030303" /> },
  // @ts-ignore - react-icons type issue
  { id: "liked", label: "Liked videos", icon: <MdThumbUpAlt size={24} color="#030303" /> },
  // @ts-ignore - react-icons type issue
  { id: "downloads", label: "Downloads", icon: <MdDownload size={24} color="#030303" /> },
];

const subscriptionItems: MenuItem[] = [
  { id: "sub1", label: "ESA Speedrunning", icon: <View style={{width: 24, height: 24, borderRadius: 12, backgroundColor: "#ff0000"}} /> },
  { id: "sub2", label: "Adult Swim", icon: <View style={{width: 24, height: 24, borderRadius: 12, backgroundColor: "#00ff00"}} /> },
  { id: "sub3", label: "Cracked", icon: <View style={{width: 24, height: 24, borderRadius: 12, backgroundColor: "#0000ff"}} /> },
  { id: "sub4", label: "WatchMojo.com", icon: <View style={{width: 24, height: 24, borderRadius: 12, backgroundColor: "#ffff00"}} /> },
  { id: "sub5", label: "Bigg Jah", icon: <View style={{width: 24, height: 24, borderRadius: 12, backgroundColor: "#ff00ff"}} /> },
];

const Sidebar: React.FC = () => {
  const { isOpen, closeSidebar } = useSidebar();
  const { isMobile, isTablet } = useResponsive();
  const [activeItem, setActiveItem] = React.useState("home");
  const [hoveredItem, setHoveredItem] = React.useState<string | null>(null);

  const renderMenuItem = (item: MenuItem) => {
    const isActive = activeItem === item.id;
    const isHovered = hoveredItem === item.id;

    return (
      <Pressable
        key={item.id}
        onPress={() => {
          setActiveItem(item.id);
          if (isMobile || isTablet) {
            closeSidebar();
          }
        }}
        onHoverIn={() => setHoveredItem(item.id)}
        onHoverOut={() => setHoveredItem(null)}
        style={[
          styles.menuItem,
          isHovered && styles.menuItemHover,
          isActive && styles.menuItemActive,
        ]}
      >
        <View style={styles.menuIcon}>{item.icon}</View>
        <Text style={[styles.menuText, isActive && styles.menuTextActive]}>
          {item.label}
        </Text>
      </Pressable>
    );
  };

  const sidebarContent = (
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

  // Desktop: always show sidebar
  if (!isMobile && !isTablet) {
    return sidebarContent;
  }

  // Mobile/Tablet: drawer that opens/closes
  return (
    <>
      {isOpen && (
        <Pressable style={styles.overlay} onPress={closeSidebar} />
      )}
      <View style={[styles.mobileDrawer, !isOpen && styles.hidden]}>
        {sidebarContent}
      </View>
    </>
  );
};

export default Sidebar;
