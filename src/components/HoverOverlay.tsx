import * as React from "react";
import { View, Text, Image, StyleSheet, Animated } from "react-native";
import { useHover } from "../context/HoverContext";

const styles = StyleSheet.create({
  overlay: {
    position: "fixed" as any,
    zIndex: 999999,
    pointerEvents: "none",
  },
  cardContent: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 24,
    elevation: 50,
  },
  thumbnailContainer: {
    position: "relative",
    width: "100%",
    aspectRatio: 16 / 9,
    backgroundColor: "#202020",
    borderRadius: 12,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    overflow: "hidden",
  },
  thumbnail: {
    width: "100%",
    height: "100%",
  },
  videoInfo: {
    paddingHorizontal: 12,
    paddingBottom: 12,
  },
  title: {
    fontSize: 15,
    fontWeight: "600",
    color: "#0f0f0f",
    marginBottom: 4,
    lineHeight: 20,
  },
  channelName: {
    fontSize: 12,
    color: "#606060",
    marginBottom: 2,
  },
  viewsAndDate: {
    fontSize: 12,
    color: "#606060",
  },
  description: {
    fontSize: 12,
    color: "#0f0f0f",
    lineHeight: 18,
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#e5e5e5",
  },
  timestampBadge: {
    position: "absolute",
    bottom: 8,
    right: 8,
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 4,
  },
  timestampText: {
    color: "#ffffff",
    fontSize: 12,
    fontWeight: "600",
  },
});

const HoverOverlay: React.FC = () => {
  const { hoveredVideo, hoverPosition } = useHover();
  const scaleAnim = React.useRef(new Animated.Value(1)).current;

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
          width: hoverPosition.width + 16,
          transform: [{ scale: scaleAnim }],
        },
      ]}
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
          <Text style={styles.title} numberOfLines={3}>
            {hoveredVideo.snippet.title}
          </Text>
          <Text style={styles.channelName} numberOfLines={1}>
            {hoveredVideo.snippet.channelTitle}
          </Text>
          <Text style={styles.viewsAndDate}>
            {formatDate(hoveredVideo.snippet.publishedAt)}
          </Text>
          <Text style={styles.description} numberOfLines={3}>
            {hoveredVideo.snippet.description || "No description available"}
          </Text>
        </View>
      </View>
    </Animated.View>
  );
};

export default HoverOverlay;
