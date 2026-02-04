import { ImageGenerator } from './adapter';
import { generateImageAction } from '@/actions/generate';

export class ServerActionAdapter implements ImageGenerator {

    constructor(
        private metadata: {
            lat: number;
            lng: number;
            weatherCode: number;
            isDay: boolean;
            season: string;
        }
    ) { }

    async generate(baseImageUrl: string, prompt: string): Promise<string> {
        // Delegate to the Server Action
        return await generateImageAction(baseImageUrl, prompt, this.metadata);
    }
}
