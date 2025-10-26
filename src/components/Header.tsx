import * as React from "react";
import { View, Text, StyleSheet, TextInput, Pressable, ViewStyle, TextStyle } from "react-native";
import { IoMenu, IoSearch, IoNotificationsOutline, IoLogoYoutube } from "react-icons/io5";
import { MdVideoCall } from "react-icons/md";
import { useSearch } from "../context/SearchContext";
import { useSidebar } from "../context/SidebarContext";
import { useResponsive } from "../hooks/useResponsive";


interface WebViewStyle extends ViewStyle {
  cursor?: string;
  gap?: number;
}


interface WebTextStyle extends TextStyle {
  outlineStyle?: string;
}

const styles = StyleSheet.create<{
  container: ViewStyle;
  leftSection: ViewStyle;
  menuButton: WebViewStyle;
  menuIcon: ViewStyle;
  logo: WebViewStyle;
  logoIcon: ViewStyle;
  logoText: TextStyle;
  centerSection: ViewStyle;
  centerSectionDesktop: ViewStyle;
  centerSectionTablet: ViewStyle;
  centerSectionMobile: ViewStyle;
  searchContainer: ViewStyle;
  searchInput: WebTextStyle;
  searchButton: WebViewStyle;
  searchIcon: ViewStyle;
  rightSection: WebViewStyle;
  rightSectionMobile: WebViewStyle;
  logoTextHidden: ViewStyle;
  iconButton: WebViewStyle;
  iconButtonHover: ViewStyle;
  icon: ViewStyle;
  userAvatar: ViewStyle;
}>({
  container: {
    height: 56,
    backgroundColor: "#ffffff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e5e5",
    zIndex: 1,
    position: "relative",
  },
  leftSection: {
    flexDirection: "row",
    alignItems: "center",
  },
  menuButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
    cursor: "pointer",
  },
  menuIcon: {
    width: 24,
    height: 3,
    backgroundColor: "#030303",
    borderRadius: 2,
  },
  logo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  logoIcon: {
    width: 32,
    height: 32,
    backgroundColor: "#ff0000",
    borderRadius: 4,
    marginRight: 4,
  },
  logoText: {
    fontSize: 20,
    fontWeight: "600",
    color: "#030303",
  },
  centerSection: {
    flex: 1,
    maxWidth: 640,
    flexDirection: "row",
  },
  centerSectionDesktop: {
    marginHorizontal: 40,
  },
  centerSectionTablet: {
    marginHorizontal: 16,
  },
  centerSectionMobile: {
    marginHorizontal: 8,
  },
  searchContainer: {
    flex: 1,
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#cccccc",
    borderRadius: 40,
    overflow: "hidden",
  },
  searchInput: {
    flex: 1,
    paddingHorizontal: 16,
    fontSize: 16,
    outlineStyle: "none",
    paddingVertical:10
  },
  searchButton: {
    width: 64,
    backgroundColor: "#f8f8f8",
    justifyContent: "center",
    alignItems: "center",
    borderLeftWidth: 1,
    borderLeftColor: "#cccccc",
    cursor: "pointer",
  },
  searchIcon: {
    width: 20,
    height: 20,
    backgroundColor: "#030303",
    borderRadius: 2,
  },
  rightSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  rightSectionMobile: {
    gap: 4,
  },
  logoTextHidden: {
    display: "none",
  },
  iconButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    cursor: "pointer",
    borderRadius: 20,
  },
  iconButtonHover: {
    backgroundColor: "#f2f2f2",
  },
  icon: {
    width: 24,
    height: 24,
    backgroundColor: "#030303",
    borderRadius: 2,
  },
  userAvatar: {
    width: 32,
    height: 32,
    backgroundColor: "#ff0000",
    borderRadius: 16,
  },
});

const Header: React.FC = () => {
  const { searchQuery: globalSearchQuery, setSearchQuery: setGlobalSearchQuery } = useSearch();
  const { toggleSidebar } = useSidebar();
  const { isMobile, isTablet, isDesktop } = useResponsive();
  const [inputValue, setInputValue] = React.useState(globalSearchQuery);
  const [hoveredButton, setHoveredButton] = React.useState<string | null>(null);

  const handleSearch = () => {
    if (inputValue.trim()) {
      setGlobalSearchQuery(inputValue.trim());
    }
  };

  const handleKeyPress = (e: any) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.leftSection}>
        <Pressable style={styles.menuButton} onPress={toggleSidebar}>
          {/* @ts-ignore - react-icons type issue */}
          <IoMenu size={24} color="#030303" />
        </Pressable>
        <View style={styles.logo}>
          {/* @ts-ignore - react-icons type issue */}
          <IoLogoYoutube size={32} color="#FF0000" />
          {!isMobile && <Text style={styles.logoText}>YouTube</Text>}
        </View>
      </View>

      <View style={[
        styles.centerSection,
        isDesktop && styles.centerSectionDesktop,
        isTablet && styles.centerSectionTablet,
        isMobile && styles.centerSectionMobile,
      ]}>
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search"
            value={inputValue}
            onChangeText={setInputValue}
            onSubmitEditing={handleSearch}
            // @ts-ignore - onKeyPress works in React Native Web
            onKeyPress={handleKeyPress}
          />
          <Pressable style={styles.searchButton} onPress={handleSearch}>
            {/* @ts-ignore - react-icons type issue */}
            <IoSearch size={20} color="#030303" />
          </Pressable>
        </View>
      </View>

      <View style={[styles.rightSection, isMobile && styles.rightSectionMobile]}>
        {!isMobile && (
          <Pressable
            onHoverIn={() => setHoveredButton("create")}
            onHoverOut={() => setHoveredButton(null)}
            style={[
              styles.iconButton,
              hoveredButton === "create" && styles.iconButtonHover,
            ]}
          >
            {/* @ts-ignore - react-icons type issue */}
            <MdVideoCall size={24} color="#030303" />
          </Pressable>
        )}
        {!isMobile && (
          <Pressable
            onHoverIn={() => setHoveredButton("notifications")}
            onHoverOut={() => setHoveredButton(null)}
            style={[
              styles.iconButton,
              hoveredButton === "notifications" && styles.iconButtonHover,
            ]}
          >
            {/* @ts-ignore - react-icons type issue */}
            <IoNotificationsOutline size={24} color="#030303" />
          </Pressable>
        )}
        {isMobile && (
          <Pressable style={styles.iconButton}>
            {/* @ts-ignore - react-icons type issue */}
            <IoSearch size={24} color="#030303" />
          </Pressable>
        )}
        <View style={styles.userAvatar} />
      </View>
    </View>
  );
};

export default Header;
