'use server';

// import Replicate from 'replicate';
import { GeminiAdapter } from '@/services/ai/gemini-adapter';
import { findCachedImage, cacheImageRecord } from '@/db/queries';

// Initialize Gemini Adapter
// Uses GEMINI_API_KEY from env
const gemini = new GeminiAdapter(process.env.GEMINI_API_KEY || '');

export async function generateImageAction(
    baseImageUrl: string,
    prompt: string,
    metadata: {
        lat: number;
        lng: number;
        weatherCode: number;
        isDay: boolean;
        season: string;
    }
): Promise<string> {
    const { lat, lng } = metadata;

    const locationHash = `${lat.toFixed(4)},${lng.toFixed(4)}`;
    const weatherCondition = `code:${metadata.weatherCode}_day:${metadata.isDay}`;
    const season = metadata.season;

    // 1. Check Cache
    const cached = await findCachedImage(locationHash, weatherCondition, season);
    if (cached) {
        console.log('[Server Action] Cache Hit:', cached.imageUrl);
        return cached.imageUrl;
    }

    // 2. Generate if Cache Miss
    console.log('[Server Action] Cache Miss. Generating via Gemini...');

    if (!process.env.GEMINI_API_KEY) {
        console.warn('Missing GEMINI_API_KEY, falling back to mock delay.');
        await new Promise(r => setTimeout(r, 2000));
        return `https://placehold.co/800x600/indigo/white?text=Mock+Gemini+Fallback`;
    }

    try {
        // Pipeline:
        // 1. Gemini Vision describes the scene.
        // 2. (Simulated/Stubbed) Imagen 3 generation based on description.

        const generatedUrl = await gemini.generate(baseImageUrl, prompt);

        // 3. Cache Result
        await cacheImageRecord(locationHash, weatherCondition, season, generatedUrl);

        return generatedUrl;

    } catch (error) {
        console.error('Gemini generation failed:', error);
        // Fallback URL for error case
        return `https://placehold.co/800x600/red/white?text=Generation+Failed`;
    }
}
