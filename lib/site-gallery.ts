// Screenshots of the live website, shown on /work/<slug> and /case-studies/<slug>.
// Files live in public/images/case-studies/<slug>/: d-*.jpg are desktop (1600x1000),
// p-*.jpg are phone (720 wide). Add a slug here to show the gallery on its pages.
export type SiteGallery = { url: string; desktop: string[]; mobile: string[] }

const shots = (slug: string, d: number, p: number) => ({
  desktop: Array.from({ length: d }, (_, i) => `/images/case-studies/${slug}/d-${i + 1}.jpg`),
  mobile: Array.from({ length: p }, (_, i) => `/images/case-studies/${slug}/p-${i + 1}.jpg`),
})

export const siteGalleries: Record<string, SiteGallery> = {
  suda: { url: 'https://s-u-d-a.com', ...shots('suda', 4, 4) },
  dsk: { url: 'https://dskclinic.com', ...shots('dsk', 4, 4) },
  'meko-international-hospital': { url: 'https://mekoclinic.com', ...shots('meko-international-hospital', 4, 4) },
  'awii-house': { url: 'https://awiihouse.com', ...shots('awii-house', 4, 4) },
  'bbk-menu': { url: 'https://www.bkkmenu.com', ...shots('bbk-menu', 4, 4) },
  panpuri: { url: 'https://panpuri.com', ...shots('panpuri', 4, 4) },
  savelberg: { url: 'https://www.savelbergth.com', ...shots('savelberg', 4, 4) },
  'shanghai-mansion-bangkok': { url: 'https://www.shanghaimansion.com', ...shots('shanghai-mansion-bangkok', 4, 4) },
  'canapaya-residences': { url: 'https://www.canapaya.com', ...shots('canapaya-residences', 4, 4) },
  'prima-marine': { url: 'https://www.primamarine.co.th', ...shots('prima-marine', 4, 4) },
  rfs: { url: 'https://www.rfsworld.com', ...shots('rfs', 4, 4) },
  folium: { url: 'https://foliumjewels.com', ...shots('folium', 4, 4) },
  'outsider-artist': { url: 'https://www.outsiderartist.us', ...shots('outsider-artist', 4, 4) },
  tacori: { url: 'https://www.tacori.com', ...shots('tacori', 4, 4) },
}

export function getSiteGallery(slug: string): SiteGallery | undefined {
  return siteGalleries[slug]
}
