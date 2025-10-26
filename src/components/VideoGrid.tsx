import * as React from "react";
import {
  View,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Text,
} from "react-native";
import { searchVideos, VideoItem } from "../services/youtubeAPI";
import VideoCard from "./VideoCard";
import VideoCardSkeleton from "./VideoCardSkeleton";
import { HoverProvider } from "../context/HoverContext";
import HoverOverlay from "./HoverOverlay";
import { useSearch } from "../context/SearchContext";
import { useResponsive } from "../hooks/useResponsive";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9f9f9",
     zIndex: 0
  },
  contentContainer: {
    padding: 16,
  },
  columnWrapper: {
    justifyContent: "space-between",
  },
  loadingContainer: {
    padding: 20,
    alignItems: "center",
  },
  errorContainer: {
    padding: 20,
    alignItems: "center",
  },
  errorText: {
    color: "#ff0000",
    fontSize: 14,
  },
  itemContainer: {
    width: "32%",
    marginBottom: 16,
  },
  itemContainerMobile: {
    width: "100%",
  },
  itemContainerTablet: {
    width: "48%",
  },
});

const VideoGridContent: React.FC = () => {
  const { searchQuery } = useSearch();
  const { isMobile, isTablet } = useResponsive();
  const [videos, setVideos] = React.useState<VideoItem[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [nextPageToken, setNextPageToken] = React.useState<string | undefined>();
  const [error, setError] = React.useState<string | null>(null);

  // Calculate number of columns based on screen size
  const numColumns = isMobile ? 1 : isTablet ? 2 : 3;
  const [currentColumns, setCurrentColumns] = React.useState(numColumns);

  // Update columns when screen size changes
  React.useEffect(() => {
    if (numColumns !== currentColumns) {
      setCurrentColumns(numColumns);
    }
  }, [numColumns]);

  const loadVideos = async (isInitial = false) => {
    if (loading) return;

    try {
      setLoading(true);
      setError(null);

      const token = isInitial ? undefined : nextPageToken;
      const response = await searchVideos(searchQuery, token, 20);

      setVideos((prev) => (isInitial ? response.items : [...prev, ...response.items]));
      setNextPageToken(response.nextPageToken);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load videos");
      console.error("Error loading videos:", err);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    loadVideos(true);
  }, [searchQuery]);

  const handleEndReached = () => {
    if (nextPageToken && !loading) {
      loadVideos(false);
    }
  };

  const renderItem = ({ item }: { item: VideoItem }) => (
    <View style={[
      styles.itemContainer,
      isMobile && styles.itemContainerMobile,
      isTablet && styles.itemContainerTablet,
    ]}>
      <VideoCard video={item} />
    </View>
  );

  const renderSkeleton = () => (
    <View style={[
      styles.itemContainer,
      isMobile && styles.itemContainerMobile,
      isTablet && styles.itemContainerTablet,
    ]}>
      <VideoCardSkeleton />
    </View>
  );

  const renderFooter = () => {
    if (!loading || videos.length === 0) return null;
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#ff0000" />
      </View>
    );
  };

  if (error && videos.length === 0) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  // Show skeleton loaders on initial load
  if (loading && videos.length === 0) {
    const skeletonCount = isMobile ? 6 : isTablet ? 8 : 12;
    const skeletonData = Array.from({ length: skeletonCount }, (_, i) => i);

    return (
      <View style={styles.container}>
        <FlatList
          key={currentColumns}
          data={skeletonData}
          renderItem={renderSkeleton}
          keyExtractor={(item) => `skeleton-${item}`}
          numColumns={currentColumns}
          columnWrapperStyle={currentColumns > 1 ? styles.columnWrapper : undefined}
          contentContainerStyle={styles.contentContainer}
        />
        <HoverOverlay />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        key={currentColumns}
        data={videos}
        renderItem={renderItem}
        keyExtractor={(item, index) => `${item.id.videoId}-${index}`}
        numColumns={currentColumns}
        columnWrapperStyle={currentColumns > 1 ? styles.columnWrapper : undefined}
        contentContainerStyle={styles.contentContainer}
        onEndReached={handleEndReached}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
      />
      <HoverOverlay />
    </View>
  );
};

const VideoGrid: React.FC = () => {
  return (
    <HoverProvider>
      <VideoGridContent />
    </HoverProvider>
  );
};

export default VideoGrid;
