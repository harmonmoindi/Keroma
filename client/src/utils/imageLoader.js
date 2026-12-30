// Shared image loader for gallery slides and startup preloading.
// Health Grab assets may be stored in Cloudinary with or without the folder
// name included in their public ID, so try both delivery URL forms.
const preloadCache = new Map();

export function getImageCandidates(url, isHealthGrab = false) {
  if (!url) return [];
  if (!isHealthGrab) return [url];
  const folderSegment = "/health_grab/";
  if (url.includes(folderSegment)) {
    return [...new Set([url, url.replace(folderSegment, "/")])];
  }
  const uploadSegment = "/image/upload/";
  if (url.includes(uploadSegment)) {
    const [prefix, remainder] = url.split(uploadSegment);
    const separator = remainder.indexOf("/");
    if (separator !== -1) {
      const transformations = remainder.slice(0, separator);
      const publicId = remainder.slice(separator + 1);
      const withFolder = `${prefix}${uploadSegment}${transformations}/health_grab/${publicId}`;
      return [...new Set([url, withFolder])];
    }
  }
  return [url];
}

export function preloadImage(url, isHealthGrab = false) {
  const candidates = getImageCandidates(url, isHealthGrab);
  if (!candidates.length) return Promise.resolve(false);
  const cacheKey = candidates.join("|");
  if (preloadCache.has(cacheKey)) return preloadCache.get(cacheKey);
  const promise = new Promise((resolve) => {
    let candidateIndex = 0;
    const tryNext = () => {
      if (candidateIndex >= candidates.length) return resolve(false);
      const image = new Image();
      image.decoding = "async";
      image.onload = () => resolve(true);
      image.onerror = () => { candidateIndex += 1; tryNext(); };
      image.src = candidates[candidateIndex];
    };
    tryNext();
  });
  preloadCache.set(cacheKey, promise);
  return promise;
}

// Warm all Health Grab images at startup without launching 40 requests at once.
export async function preloadImages(items, concurrency = 4) {
  const queue = [...items];
  const workers = Array.from({ length: Math.min(concurrency, queue.length) }, async () => {
    while (queue.length) {
      const item = queue.shift();
      if (item) await preloadImage(item.image_url, item.category === "health_grab");
    }
  });
  await Promise.all(workers);
}
