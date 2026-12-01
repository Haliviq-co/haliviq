// Screenshots of the live website, shown on /work/<slug> and /case-studies/<slug>.
// Files live in public/images/case-studies/<slug>/: d-*.jpg are desktop (1600x1000),
// p-*.jpg are phone (720 wide). Add a slug here to show the gallery on its pages.
export type SiteGallery = { url: string; desktop: string[]; mobile: string[] }

const shots = (slug: string, d: number, p: number) => ({
  desktop: Array.from({ length: d }, (_, i) => `/images/case-studies/${slug}/d-${i + 1}.jpg`),
  mobile: Array.from({ length: p }, (_, i) => `/images/case-studies/${slug}/p-${i + 1}.jpg`),
})

export const siteGalleries: Record<string, SiteGallery> = {
  folium: { url: 'https://foliumjewels.com', ...shots('folium', 4, 4) },
  'outsider-artist': { url: 'https://www.outsiderartist.us', ...shots('outsider-artist', 4, 4) },
  tacori: { url: 'https://www.tacori.com', ...shots('tacori', 4, 4) },
}

export function getSiteGallery(slug: string): SiteGallery | undefined {
  return siteGalleries[slug]
}
