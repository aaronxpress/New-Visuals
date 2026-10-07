// GET /api/reviews: the latest Google reviews of the business, via the Google Places API (New).
// Vercel's CDN caches the answer for 6 hours, so Google is asked at most a few times a day and
// new reviews show up on the site automatically. Without GOOGLE_PLACES_API_KEY this returns
// { reviews: [] } and the site keeps showing its own reviews (src/reviews.js).
// Note: Google returns at most 5 reviews (the ones it considers most relevant).

const env = (key, fallback = "") => process.env[key] || fallback;
const PLACE_ID = () => env("GOOGLE_PLACE_ID", "ChIJB7oIYWtXw0cRVtdMBaVU3bM");
const MIN_RATING = 4; // only show positive reviews

export default async function handler(req, res) {
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });

  const key = env("GOOGLE_PLACES_API_KEY");
  const lang = req.query?.lang === "en" || /[?&]lang=en\b/.test(req.url || "") ? "en" : "nl";
  if (!key) {
    res.setHeader("Cache-Control", "public, s-maxage=3600");
    return res.status(200).json({ reviews: [] });
  }

  try {
    const response = await fetch(
      `https://places.googleapis.com/v1/places/${PLACE_ID()}?languageCode=${lang}`,
      {
        headers: {
          "X-Goog-Api-Key": key,
          "X-Goog-FieldMask": "rating,userRatingCount,googleMapsUri,reviews",
        },
      },
    );
    if (!response.ok) throw new Error(`Places API ${response.status}: ${await response.text()}`);
    const place = await response.json();

    const reviews = (place.reviews || [])
      .filter((r) => r.rating >= MIN_RATING && (r.originalText?.text || r.text?.text))
      .map((r) => ({
        name: r.authorAttribution?.displayName || "Google user",
        profile: r.authorAttribution?.uri || null,
        rating: r.rating,
        // The review as the client wrote it (not Google's automatic translation).
        text: r.originalText?.text || r.text?.text,
        when: r.relativePublishTimeDescription || "",
        link: r.googleMapsUri || place.googleMapsUri || null,
      }));

    res.setHeader("Cache-Control", "public, s-maxage=21600, stale-while-revalidate=86400");
    return res.status(200).json({
      rating: place.rating ?? null,
      count: place.userRatingCount ?? null,
      url: place.googleMapsUri ?? null,
      reviews,
    });
  } catch (error) {
    console.error(error);
    res.setHeader("Cache-Control", "public, s-maxage=600");
    return res.status(200).json({ reviews: [] });
  }
}
