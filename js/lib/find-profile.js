export const findProfile = (query, profiles) => {
  const wanted = query.trim().toLowerCase();
  if (!wanted) return undefined;
  return profiles.find(profile => profile.name.toLowerCase().includes(wanted));
};
