import { ImageGenerator } from './adapter';

export class MockGenerator implements ImageGenerator {
    async generate(baseImageUrl: string, prompt: string): Promise<string> {
        console.log(`[MockGenerator] Generating image for prompt: "${prompt}"`);
        console.log(`[MockGenerator] Base Image: ${baseImageUrl}`);

        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 2000));

        // Return a dummy placeholder image URL (e.g., from a placeholder service or just the original)
        // For visual distinctness, let's append a query param or use a specific placeholder
        return `https://placehold.co/600x400/orange/white?text=Mock+Ghibli+Style`;
    }
}
