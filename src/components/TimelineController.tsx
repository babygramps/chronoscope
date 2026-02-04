'use client';

import { useEffect } from 'react';
import { useTimelineStore } from '@/store/timeline';
import { useDebounce } from '@/hooks/useDebounce';
import { ServerActionAdapter } from '@/services/ai/server-action-adapter';
// import { MockGenerator } from '@/services/ai/mock';

export function TimelineController() {
    const {
        currentIndex,
        weatherData,
        loadedImages,
        cacheImage,
        setIsGenerating,
    } = useTimelineStore();

    const debouncedIndex = useDebounce(currentIndex, 500);

    useEffect(() => {
        async function checkAndGenerate() {
            if (!weatherData[debouncedIndex]) return;

            const currentEvent = weatherData[debouncedIndex];
            const timeKey = currentEvent.time;

            // Check if image is already cached locally (in-memory store)
            if (loadedImages[timeKey]) {
                return;
            }

            console.log(`[Controller] Image missing for ${timeKey}. Initiating generation...`);
            setIsGenerating(true);

            try {
                // Construct Metadata for the adapter
                const metadata = {
                    lat: 37.8044, // Hardcoded for now, ideal to get from store
                    lng: -122.2712,
                    weatherCode: currentEvent.weatherCode,
                    isDay: currentEvent.isDay,
                    season: 'current', // Could calculate based on date
                };

                const adapter = new ServerActionAdapter(metadata);
                const prompt = `${currentEvent.description}, ${currentEvent.isDay ? 'Daytime' : 'Nighttime'}`;

                // We need the real static map URL to pass as "Base Image"
                // Ideally, StreetViewFetcher logic is shared or we reconstruct it here.
                const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY || '';
                const baseImageUrl = `https://maps.googleapis.com/maps/api/streetview?size=640x640&location=${metadata.lat},${metadata.lng}&fov=90&heading=0&pitch=0&key=${apiKey}`;

                const url = await adapter.generate(baseImageUrl, prompt);

                cacheImage(timeKey, url);
            } catch (error) {
                console.error('Generation failed:', error);
            } finally {
                setIsGenerating(false);
            }
        }

        checkAndGenerate();
    }, [debouncedIndex, weatherData, loadedImages, cacheImage, setIsGenerating]);

    return null;
}
