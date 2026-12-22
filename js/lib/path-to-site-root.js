export const pathToSiteRoot = pathname =>
  ['/profiles/', '/businesses/', '/events/'].some(folder => pathname.includes(folder)) ? '../../' : './';
