import * as React from "react";
import { View, StyleSheet } from "react-native";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import VideoGrid from "../components/VideoGrid";
import { SearchProvider } from "../context/SearchContext";
import { SidebarProvider } from "../context/SidebarContext";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  mainContent: {
    flex: 1,
    flexDirection: "row",
    overflow: "visible",
    position: "relative",
     zIndex: 0
  },
  contentArea: {
    flex: 1,
    overflow: "visible",
    position: "relative",
     zIndex: 0
  },
});

const Home = () => {
  return (
    <SearchProvider>
      <SidebarProvider>
        <View style={styles.container}>
          <Header />
          <View style={styles.mainContent}>
            <Sidebar />
            <View style={styles.contentArea}>
              <VideoGrid />
            </View>
          </View>
        </View>
      </SidebarProvider>
    </SearchProvider>
  );
};

export default Home;
