export interface ImageGenerator {
    generate(baseImageUrl: string, prompt: string): Promise<string>;
}
