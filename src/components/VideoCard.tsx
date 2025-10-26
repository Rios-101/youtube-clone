import * as React from "react";
import { View, Text, Image, StyleSheet, Pressable } from "react-native";
import { VideoItem } from "../services/youtubeAPI";
import { useHover } from "../context/HoverContext";
import { useResponsive } from "../hooks/useResponsive";

interface VideoCardProps {
  video: VideoItem;
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
    cursor: "pointer",
    position: "relative",
  },
  cardContent: {
    position: "relative",
    borderRadius: 12,
  },
  thumbnailContainer: {
    position: "relative",
    width: "100%",
    aspectRatio: 16 / 9,
    backgroundColor: "#202020",
    borderRadius: 12,
    overflow: "hidden",
  },
  thumbnail: {
    width: "100%",
    height: "100%",
  },
  videoInfo: {
    paddingTop: 12,
    paddingRight: 8,
  },
  title: {
    fontSize: 14,
    fontWeight: "500",
    color: "#0f0f0f",
    marginBottom: 4,
    lineHeight: 20,
  },
  titleMobile: {
    fontSize: 16,
    lineHeight: 22,
  },
  channelName: {
    fontSize: 12,
    color: "#606060",
    marginBottom: 2,
  },
  channelNameMobile: {
    fontSize: 14,
  },
  viewsAndDate: {
    fontSize: 12,
    color: "#606060",
  },
  viewsAndDateMobile: {
    fontSize: 14,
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
  const { setHoveredVideo } = useHover();
  const { isMobile } = useResponsive();
  const hoverTimeoutRef = React.useRef<number | null>(null);
  const cardRef = React.useRef<any>(null);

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
    // Delay before showing hover overlay
    hoverTimeoutRef.current = setTimeout(() => {
      if (cardRef.current) {
        // Get the DOM element position
        const element = cardRef.current;
        if (element && element.getBoundingClientRect) {
          const rect = element.getBoundingClientRect();
          setHoveredVideo(video, {
            x: rect.left,
            y: rect.top,
            width: rect.width,
            height: rect.height,
          });
        }
      }
    }, 500);
  };

  const handleHoverOut = () => {
    // Clear timeout if user leaves before 500ms
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    // Don't hide the overlay here - let the HoverOverlay handle it when mouse leaves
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
      ref={cardRef}
      onHoverIn={handleHoverIn}
      onHoverOut={handleHoverOut}
      style={styles.container}
    >
      <View style={styles.cardContent}>
        <View style={styles.thumbnailContainer}>
          <Image
            source={{ uri: video.snippet.thumbnails.high.url }}
            style={styles.thumbnail}
            resizeMode="cover"
          />
          <View style={styles.timestampBadge}>
            <Text style={styles.timestampText}>10:23</Text>
          </View>
        </View>
        <View style={styles.videoInfo}>
          <Text style={[styles.title, isMobile && styles.titleMobile]} numberOfLines={2}>
            {video.snippet.title}
          </Text>
          <Text style={[styles.channelName, isMobile && styles.channelNameMobile]} numberOfLines={1}>
            {video.snippet.channelTitle}
          </Text>
          <Text style={[styles.viewsAndDate, isMobile && styles.viewsAndDateMobile]}>
            {formatDate(video.snippet.publishedAt)}
          </Text>
        </View>
      </View>
    </Pressable>
  );
};

export default VideoCard;
