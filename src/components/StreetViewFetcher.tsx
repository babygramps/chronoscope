import React from 'react';

interface StreetViewFetcherProps {
    lat: number;
    lng: number;
    heading?: number;
    pitch?: number;
    fov?: number;
    width?: number;
    height?: number;
    className?: string;
}

export function StreetViewFetcher({
    lat,
    lng,
    heading = 0,
    pitch = 0,
    fov = 90,
    width = 600,
    height = 400,
    className,
}: StreetViewFetcherProps) {
    // Construct the Google Maps Static API URL for Street View
    // Note: key is required usually, but sometimes works without for low volume/dev? 
    // We'll add a placeholder if no key is present in env, or rely on the user adding it.
    // For now, let's assume we might need a key.

    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY || '';

    // If no API key, we might want to return a placeholder or try anyway (it will likely error or show watermark)

    const baseUrl = 'https://maps.googleapis.com/maps/api/streetview';
    const src = `${baseUrl}?size=${width}x${height}&location=${lat},${lng}&fov=${fov}&heading=${heading}&pitch=${pitch}&key=${apiKey}`;

    return (
        <div className={`overflow-hidden rounded-lg shadow-lg bg-black ${className}`}>
            {/* Using standard img for now to avoid extensive next.config setup for the dynamic domain, 
            but unoptimized NextImage is also an option. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
                src={src}
                alt={`Street View at ${lat}, ${lng}`}
                className="w-full h-full object-cover"
            />
        </div>
    );
}
