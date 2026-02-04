# API Key Setup Guide

Follow these steps to get the keys required for `.env.local`.

## 1. Google Maps Static API Key
**Required for:** Generating the base Street View images.

1.  Go to the [Google Cloud Console](https://console.cloud.google.com/).
2.  Create a new project (e.g., "Ghibli Chronoscope").
3.  Navigate to **APIs & Services > Library**.
4.  Search for **"Maps Static API"** and enable it.
5.  Go to **APIs & Services > Credentials**.
6.  Click **Create Credentials > API Key**.
7.  Copy the key string.
8.  Restict it to "Maps Static API" and your domain.
9.  Paste into `.env.local` as `NEXT_PUBLIC_GOOGLE_MAPS_KEY`.

## 2. Google Gemini API Key
**Required for:** AI Vision (Scene Description) and Image Generation.

1.  Go to [Google AI Studio](https://aistudio.google.com/).
2.  Click **Get API key** (top-left).
3.  Click **Create API key** (in new or existing project).
4.  Copy the key string.
5.  Paste into `.env.local` as `GEMINI_API_KEY`.

## 3. Vercel Postgres / Neon
**Required for:** Caching generated images.

1.  Go to your Vercel Dashboard -> Storage.
2.  Create Postgres database.
3.  Copy `.env` snippet to `.env.local`.
