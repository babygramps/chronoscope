import { create } from 'zustand';
import { TimelineEvent } from '@/services/weather';

interface TimelineState {
    // Data
    weatherData: TimelineEvent[];
    loadedImages: Record<string, string>; // Key: "timeIsoString" -> URL

    // Cursor
    currentIndex: number;

    // Status
    isGenerating: boolean;

    // Actions
    setWeatherData: (data: TimelineEvent[]) => void;
    setCurrentIndex: (index: number) => void;
    cacheImage: (timeKey: string, url: string) => void;
    setIsGenerating: (isGenerating: boolean) => void;

    // Helpers
    getCurrentEvent: () => TimelineEvent | undefined;
}

export const useTimelineStore = create<TimelineState>((set, get) => ({
    weatherData: [],
    loadedImages: {},
    currentIndex: 0,
    isGenerating: false,

    setWeatherData: (data) => set({ weatherData: data }),
    setCurrentIndex: (index) => set({ currentIndex: index }),
    cacheImage: (timeKey, url) =>
        set((state) => ({ loadedImages: { ...state.loadedImages, [timeKey]: url } })),
    setIsGenerating: (isGenerating) => set({ isGenerating }),

    getCurrentEvent: () => {
        const { weatherData, currentIndex } = get();
        return weatherData[currentIndex];
    },
}));
