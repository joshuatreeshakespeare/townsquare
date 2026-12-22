import { findProfile } from './find-profile.js';

export const searchDestination = (query, profiles, hostname) => {
  const profile = findProfile(query, profiles);
  if (!profile) return undefined;
  const base = hostname.includes('github.io') ? '/townsquare' : '';
  return base + profile.url;
};
