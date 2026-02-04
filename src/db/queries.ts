import { db } from './index';
import { cachedViews } from './schema';
import { eq, and } from 'drizzle-orm';

export async function findCachedImage(
    locationHash: string,
    weatherCondition: string,
    season: string
) {
    try {
        const results = await db
            .select()
            .from(cachedViews)
            .where(
                and(
                    eq(cachedViews.locationHash, locationHash),
                    eq(cachedViews.weatherCondition, weatherCondition),
                    eq(cachedViews.season, season)
                )
            )
            .limit(1);

        return results[0] || null;
    } catch (error) {
        console.error('Database read error:', error);
        return null;
    }
}

export async function cacheImageRecord(
    locationHash: string,
    weatherCondition: string,
    season: string,
    imageUrl: string
) {
    try {
        await db.insert(cachedViews).values({
            locationHash,
            weatherCondition,
            season,
            imageUrl,
        });
    } catch (error) {
        console.error('Database write error:', error);
    }
}
