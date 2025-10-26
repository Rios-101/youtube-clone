import * as React from "react";
import { View, Text, Image, StyleSheet, Pressable, Animated } from "react-native";
import { VideoItem } from "../services/youtubeAPI";

interface VideoCardProps {
  video: VideoItem;
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
    cursor: "pointer",
    position: "relative",
     zIndex: 0
  },
  containerHovered: {
    zIndex: 99999,
  },
  cardWrapper: {
    position: "relative",
     zIndex: 0
  },
  cardContent: {
    position: "relative",
    borderRadius: 12,
  },
  cardContentHovered: {
    position: "absolute",
    top: -8,
    left: -8,
    right: -8,
    zIndex: 99999,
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
    overflow: "hidden",
     zIndex: 0
  },
  thumbnailContainerHovered: {
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  thumbnail: {
    width: "100%",
    height: "100%",
  },
  videoInfo: {
    paddingTop: 12,
    paddingRight: 8,
  },
  videoInfoHovered: {
    paddingHorizontal: 12,
    paddingBottom: 12,
  },
  title: {
    fontSize: 14,
    fontWeight: "500",
    color: "#0f0f0f",
    marginBottom: 4,
    lineHeight: 20,
  },
  titleHovered: {
    fontSize: 15,
    fontWeight: "600",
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

const VideoCard: React.FC<VideoCardProps> = ({ video }) => {
  const [isHovered, setIsHovered] = React.useState(false);
  const [showExpandedCard, setShowExpandedCard] = React.useState(false);
  const scaleAnim = React.useRef(new Animated.Value(1)).current;
  const hoverTimeoutRef = React.useRef<NodeJS.Timeout | null>(null);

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

  const handleHoverIn = () => {
    setIsHovered(true);

    // Delay the expanded card appearance
    hoverTimeoutRef.current = setTimeout(() => {
      setShowExpandedCard(true);

      // Animate the card expansion
      Animated.spring(scaleAnim, {
        toValue: 1.1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }).start();
    }, 500); // 500ms delay before showing expanded card
  };

  const handleHoverOut = () => {
    setIsHovered(false);
    setShowExpandedCard(false);

    // Clear the timeout if user moves away before expansion
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }

    // Reset animations
    Animated.spring(scaleAnim, {
      toValue: 1,
      tension: 50,
      friction: 7,
      useNativeDriver: true,
    }).start();
  };

  React.useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
    };
  }, []);

  return (
    <Pressable
      onHoverIn={handleHoverIn}
      onHoverOut={handleHoverOut}
      style={styles.container}
    >
      <Animated.View
        style={[
          showExpandedCard ? styles.cardContentHovered : styles.cardContent,
          {
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <View
          style={[
            styles.thumbnailContainer,
            showExpandedCard && styles.thumbnailContainerHovered,
          ]}
        >
          <Image
            source={{ uri: video.snippet.thumbnails.high.url }}
            style={styles.thumbnail}
            resizeMode="cover"
          />
          <View style={styles.timestampBadge}>
            <Text style={styles.timestampText}>10:23</Text>
          </View>
        </View>
        <View
          style={[
            styles.videoInfo,
            showExpandedCard && styles.videoInfoHovered,
          ]}
        >
          <Text
            style={[styles.title, showExpandedCard && styles.titleHovered]}
            numberOfLines={showExpandedCard ? 3 : 2}
          >
            {video.snippet.title}
          </Text>
          <Text style={styles.channelName} numberOfLines={1}>
            {video.snippet.channelTitle}
          </Text>
          <Text style={styles.viewsAndDate}>
            {formatDate(video.snippet.publishedAt)}
          </Text>
          {showExpandedCard && (
            <Text style={styles.description} numberOfLines={3}>
              {video.snippet.description || "No description available"}
            </Text>
          )}
        </View>
      </Animated.View>
    </Pressable>
  );
};

export default VideoCard;
