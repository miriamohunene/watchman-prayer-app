# Complete Bible Integration Notes

WatchMan will load complete chapters from the open-source `wldeh/bible-api` repository through jsDelivr. The verified endpoint pattern is `https://cdn.jsdelivr.net/gh/wldeh/bible-api/bibles/{version}/books/{book}/chapters/{chapter}.json`. A live request for John 3 in KJV returned the complete chapter payload with permissive CORS headers and week-long public caching.

The reader will expose the 66-book Protestant canon using local book and chapter metadata, then request only the selected chapter. This avoids downloading an entire Bible during one visit and follows the source's chapter-based usage model. WatchMan will retain public-domain KJV, World English Bible, and American Standard Version choices. If a chapter request fails, the interface will display an error with a clear retry action rather than showing a blank reader.

Sources: [Bible API repository](https://github.com/wldeh/bible-api), [bible-api.com documentation](https://bible-api.com/), and [Daily Bible API documentation](https://dailybible.ca/api-docs).
