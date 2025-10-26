import * as React from "react";
import { VideoItem } from "../services/youtubeAPI";

interface HoverPosition {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface HoverContextType {
  hoveredVideo: VideoItem | null;
  hoverPosition: HoverPosition | null;
  setHoveredVideo: (video: VideoItem | null, position: HoverPosition | null) => void;
}

const HoverContext = React.createContext<HoverContextType | undefined>(undefined);

export const HoverProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [hoveredVideo, setHoveredVideoState] = React.useState<VideoItem | null>(null);
  const [hoverPosition, setHoverPosition] = React.useState<HoverPosition | null>(null);

  const setHoveredVideo = React.useCallback((video: VideoItem | null, position: HoverPosition | null) => {
    setHoveredVideoState(video);
    setHoverPosition(position);
  }, []);

  return (
    <HoverContext.Provider value={{ hoveredVideo, hoverPosition, setHoveredVideo }}>
      {children}
    </HoverContext.Provider>
  );
};

export const useHover = () => {
  const context = React.useContext(HoverContext);
  if (!context) {
    throw new Error("useHover must be used within HoverProvider");
  }
  return context;
};
