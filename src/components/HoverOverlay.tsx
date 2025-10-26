import * as React from "react";
import { View, Text, Image, StyleSheet, Animated, Pressable } from "react-native";
import { useHover } from "../context/HoverContext";
import { useResponsive } from "../hooks/useResponsive";

const styles = StyleSheet.create({
  overlay: {
    position: "fixed" as any,
    zIndex: 999999,
    pointerEvents: "auto",
  },
  cardContent: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.25,
    shadowRadius: 32,
    elevation: 50,
    overflow: "hidden",
  },
  thumbnailContainer: {
    position: "relative",
    width: "100%",
    aspectRatio: 16 / 9,
    backgroundColor: "#202020",
  },
  thumbnail: {
    width: "100%",
    height: "100%",
  },
  timestampBadge: {
    position: "absolute",
    bottom: 8,
    right: 8,
    backgroundColor: "rgba(0, 0, 0, 0.85)",
    paddingHorizontal: 5,
    paddingVertical: 3,
    borderRadius: 3,
  },
  timestampText: {
    color: "#ffffff",
    fontSize: 12,
    fontWeight: "600",
  },
  videoInfo: {
    padding: 12,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  leftSection: {
    flex: 1,
    flexDirection: "row",
  },
  channelAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#e0e0e0",
    marginRight: 12,
  },
  textSection: {
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: "500",
    color: "#0f0f0f",
    marginBottom: 4,
    lineHeight: 20,
  },
  channelName: {
    fontSize: 12,
    color: "#606060",
    marginBottom: 2,
  },
  viewsInfo: {
    fontSize: 12,
    color: "#606060",
  },
  menuIcon: {
    width: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 8,
  },
  menuDot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: "#606060",
    marginVertical: 1.5,
  },
  actionsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: 8,
    gap:"4px",
    borderTopWidth: 1,
    borderTopColor: "#e5e5e5",
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent:"center",
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor:"#F2F2F2",
    width:"50%",
    borderRadius:15,
    cursor:"pointer"
  },
  actionText: {
    fontSize: 13,
    color: "#0f0f0f",
    fontWeight: "500",
  },
  // Clock icon for Watch Later
  clockIcon: {
    width: 18,
    height: 18,
    borderWidth: 2,
    borderColor: "#000",
    borderRadius: 9,
    marginRight: 8,
    position: "relative",
    justifyContent: "center",
    alignItems: "center",
  },
  clockHand: {
    position: "absolute",
    width: 1.5,
    height: 5,
    backgroundColor: "#000",
    top: 2,
    left: 7,
  },
  // Queue/Playlist icon
  queueIconContainer: {
    width: 20,
    height: 20,
    marginRight: 8,
    justifyContent: "center",
  },
  queueLine: {
    height: 2.5,
    backgroundColor: "#000",
    marginVertical: 1.5,
    borderRadius: 1,
  },
  queueLineShort: {
    width: 14,
    marginLeft: 3,
  },
  queueLineLong: {
    width: 18,
  },
  // Dropdown menu styles
  dropdown: {
    position: "absolute",
    top: -150,
    right: 20,
    backgroundColor: "#ffffff",
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
    minWidth: 200,
    paddingVertical: 8,
    zIndex: 1000000,
  },
  dropdownItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  dropdownItemText: {
    fontSize: 14,
    color: "#0f0f0f",
    marginLeft: 12,
  },
});

const HoverOverlay: React.FC = () => {
  const { hoveredVideo, hoverPosition, setHoveredVideo } = useHover();
  const { isMobile, isTablet } = useResponsive();
  const scaleAnim = React.useRef(new Animated.Value(1)).current;
  const [showDropdown, setShowDropdown] = React.useState(false);

  // Disable hover overlay on mobile and tablet devices
  if (isMobile || isTablet) {
    return null;
  }

  React.useEffect(() => {
    if (hoveredVideo && hoverPosition) {
      Animated.spring(scaleAnim, {
        toValue: 1.1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }).start();
    }
  }, [hoveredVideo, hoverPosition]);

  const handleMouseEnter = () => {
    // Keep overlay visible when hovering over it
  };

  const handleMouseLeave = () => {
    // Close overlay when leaving
    setShowDropdown(false);
    setHoveredVideo(null, null);
  };

  const handleMenuClick = () => {
    setShowDropdown(!showDropdown);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 7) {
      return `${diffDays} day${diffDays !== 1 ? "s" : ""} ago`;
    } else if (diffDays < 30) {
      const weeks = Math.floor(diffDays / 7);
      return `${weeks} week${weeks !== 1 ? "s" : ""} ago`;
    } else if (diffDays < 365) {
      const months = Math.floor(diffDays / 30);
      return `${months} month${months !== 1 ? "s" : ""} ago`;
    } else {
      const years = Math.floor(diffDays / 365);
      return `${years} year${years !== 1 ? "s" : ""} ago`;
    }
  };

  if (!hoveredVideo || !hoverPosition) {
    return null;
  }

  return (
    <Animated.View
      style={[
        styles.overlay,
        {
          top: hoverPosition.y - 8,
          left: hoverPosition.x - 8,
          width: hoverPosition.width * 1.15,
          transform: [{ scale: scaleAnim }],
        },
      ]}
      // @ts-ignore - onMouseEnter/onMouseLeave work in React Native Web
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <View style={styles.cardContent}>
        <View style={styles.thumbnailContainer}>
          <Image
            source={{ uri: hoveredVideo.snippet.thumbnails.high.url }}
            style={styles.thumbnail}
            resizeMode="cover"
          />
          <View style={styles.timestampBadge}>
            <Text style={styles.timestampText}>10:23</Text>
          </View>
        </View>
        <View style={styles.videoInfo}>
          <View style={styles.topRow}>
            <View style={styles.leftSection}>
              <View style={styles.channelAvatar} />
              <View style={styles.textSection}>
                <Text style={styles.title} numberOfLines={2}>
                  {hoveredVideo.snippet.title}
                </Text>
                <Text style={styles.channelName} numberOfLines={1}>
                  {hoveredVideo.snippet.channelTitle}
                </Text>
                <Text style={styles.viewsInfo}>
                  19K watching
                </Text>
              </View>
            </View>
            <Pressable onPress={handleMenuClick} style={styles.menuIcon}>
              <View style={styles.menuDot} />
              <View style={styles.menuDot} />
              <View style={styles.menuDot} />
            </Pressable>
            {showDropdown && (
              <View style={styles.dropdown}>
                <Pressable style={styles.dropdownItem}>
                  <Text style={styles.dropdownItemText}>Add to queue</Text>
                </Pressable>
                <Pressable style={styles.dropdownItem}>
                  <Text style={styles.dropdownItemText}>Share</Text>
                </Pressable>
                <Pressable style={styles.dropdownItem}>
                  <Text style={styles.dropdownItemText}>Not interested</Text>
                </Pressable>
                <Pressable style={styles.dropdownItem}>
                  <Text style={styles.dropdownItemText}>Don't recommend channel</Text>
                </Pressable>
                <Pressable style={styles.dropdownItem}>
                  <Text style={styles.dropdownItemText}>Report</Text>
                </Pressable>
              </View>
            )}
          </View>

          <View style={styles.actionsContainer}>
            <View style={styles.actionButton}>
              <View style={styles.clockIcon}>
                <View style={styles.clockHand} />
              </View>
              <Text style={styles.actionText}>Watch later</Text>
            </View>
            <View style={styles.actionButton}>
              <View style={styles.queueIconContainer}>
                <View style={[styles.queueLine, styles.queueLineShort]} />
                <View style={[styles.queueLine, styles.queueLineLong]} />
                <View style={[styles.queueLine, styles.queueLineShort]} />
              </View>
              <Text style={styles.actionText}>Add to queue</Text>
            </View>

          </View>
        </View>
      </View>
    </Animated.View>
  );
};

export default HoverOverlay;
