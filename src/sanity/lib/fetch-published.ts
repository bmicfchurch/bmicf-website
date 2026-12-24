export async function fetchPublished<T>(
  label: string,
  query: string,
  fallback: T,
  fetcher: (query: string) => Promise<T | null>,
): Promise<T> {
  try {
    const result = await fetcher(query);
    if (result == null || (Array.isArray(result) && result.length === 0)) {
      console.info(`[cms] ${label}: no published content`);
      return fallback;
    }
    return result;
  } catch {
    console.error(`[cms] ${label}: request failed`);
    return fallback;
  }
}
