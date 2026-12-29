// The scroll film: numbered WebP frames in /public/film/desktop and /public/film/mobile.
export const film = {
  // Desktop 16:9 sequence (unchanged).
  desktop: { folder: "desktop", count: 230, crop: { right: 0.045, bottom: 0.045 } },
  // Mobile portrait sequence: currently trims padded bands from 600x1200 frames.
  // When dedicated 9:16 portrait WebP frames are provided, update count, set crop to {},
  // and optionally specify mobile chapter frame stops matching [Farm, Leaf, Sun, Mill, Pack].
  mobile: {
    folder: "mobile",
    count: 120,
    crop: { top: 0.11, bottom: 0.1 },
    stops: null,
  },
  // Which picture is on screen when each chapter is centred (counted in desktop frames).
  stops: [0, 61, 119, 166, 229],
};

export const chapters = ["Farm", "Leaf", "Sun", "Mill", "Pack"];
