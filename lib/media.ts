import starsData from '../app/data/stars.json';

export function getStars(codeUrl?: string): number | undefined {
  if (!codeUrl || !codeUrl.includes('github.com')) return undefined;
  const repoPath = codeUrl.split('github.com/')[1]?.replace(/\/$/, '');
  return repoPath ? (starsData as Record<string, number>)[repoPath] : undefined;
}

export function getVideoMedia(
  image: string,
  imageType: 'gif' | 'static' | 'video' = 'static'
): { mp4: string; poster: string } | null {
  if (imageType === 'video') {
    const base = image.replace(/^\/videos\//, '').replace(/\.mp4$/, '');
    return {
      mp4: image,
      poster: `/videos/posters/${base}.webp`,
    };
  }
  if (imageType === 'gif') {
    const base = image.replace(/^\/images\//, '').replace(/\.gif$/, '');
    return {
      mp4: `/videos/${base}.mp4`,
      poster: `/videos/posters/${base}.webp`,
    };
  }
  return null;
}
