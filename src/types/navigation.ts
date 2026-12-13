export const PAGE_PATHS = [
  '/',
  '/sobre-nosotros',
  '/quienes-somos',
  '/que-trabajamos',
  '/por-que-mushin',
  '/sobre-mi',
  '/contacto',
] as const

export type PagePath = (typeof PAGE_PATHS)[number]

export interface PageLink {
  path: PagePath
  label: string
}

export const PAGE_LINKS: readonly PageLink[] = [
  { path: '/', label: 'Inicio' },
  { path: '/sobre-nosotros', label: 'Sobre nosotros' },
  { path: '/que-trabajamos', label: 'Qué trabajamos' },
  { path: '/sobre-mi', label: 'Sobre mí' },
  { path: '/contacto', label: 'Contacto' },
]

export function isPagePath(path: string): path is PagePath {
  return PAGE_PATHS.some((pagePath) => pagePath === path)
}

export function getCurrentPagePath(): PagePath {
  const hashPath = window.location.hash.slice(1)
  if (!hashPath || !isPagePath(hashPath)) return '/'
  return normalizePagePath(hashPath)
}

export function normalizePagePath(path: PagePath): PagePath {
  if (path === '/quienes-somos') return '/sobre-nosotros'
  if (path === '/por-que-mushin') return '/que-trabajamos'
  return path
}
