'use client';

import { useEffect, useState } from 'react';
import { WeatherService } from '@/services/weather';
import { StreetViewFetcher } from '@/components/StreetViewFetcher';
import { MainCanvas } from '@/components/MainCanvas';
import { TimelineController } from '@/components/TimelineController';
import { Scrubber } from '@/components/Scrubber';
import { useTimelineStore } from '@/store/timeline';

export default function Home() {
  const [loading, setLoading] = useState(true);

  const {
    setWeatherData,
    weatherData,
    currentIndex,
    loadedImages,
    isGenerating
  } = useTimelineStore();

  // Default Location: Oakland, CA
  const lat = 37.8044;
  const lng = -122.2712;

  useEffect(() => {
    async function fetchData() {
      try {
        console.log('Fetching weather for Oakland, CA...');
        const timeline = await WeatherService.getWeatherTimeline(lat, lng);
        setWeatherData(timeline);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [setWeatherData]);

  // Derived state from store
  const currentEvent = weatherData[currentIndex];
  // Retrieve cached image for the current time step, if available
  const currentImage = currentEvent ? loadedImages[currentEvent.time] : null;

  return (
    <div className="flex flex-col items-center min-h-screen bg-slate-50 text-slate-900 font-sans p-4 bg-paper-texture">
      <TimelineController />

      <header className="w-full max-w-5xl py-6 flex justify-between items-center z-50">
        <h1 className="text-3xl font-bold tracking-tight text-slate-800 font-serif">The Ghibli Chronoscope</h1>
        <div className="text-sm font-mono text-slate-500">
          {loading ? 'Syncing Weather...' : `Lat: ${lat}, Lng: ${lng}`}
        </div>
      </header>

      <main className="w-full max-w-5xl flex flex-col gap-8 items-center">

        {/* The Main Viewport */}
        <MainCanvas
          currentImage={currentImage}
          isGenerating={isGenerating}
          baseComponent={
            <StreetViewFetcher lat={lat} lng={lng} width={1200} height={800} className="w-full h-full opacity-80 mix-blend-multiply grayscale-[0.2]" />
          }
        />

        {/* The Lens Scrubber */}
        <div className="w-full flex justify-center py-4">
          <Scrubber />
        </div>

        {/* Info Panel */}
        <div className="text-center space-y-1">
          <div className="text-2xl font-serif font-bold text-slate-800">
            {currentEvent ? new Date(currentEvent.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '--:--'}
          </div>
          <div className="text-md text-slate-600 italic">
            {currentEvent?.description} • {currentEvent?.temperature}°C
          </div>
        </div>

      </main>
    </div>
  );
}
