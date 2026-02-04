import { pgTable, uuid, text, timestamp, varchar } from 'drizzle-orm/pg-core';

export const cachedViews = pgTable('cached_views', {
    id: uuid('id').defaultRandom().primaryKey(),
    locationHash: text('location_hash').notNull(),
    weatherCondition: text('weather_condition').notNull(),
    season: varchar('season', { length: 20 }).notNull(),
    imageUrl: text('image_url').notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
});
