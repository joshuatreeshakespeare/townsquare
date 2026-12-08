export const findProfile = (query, profiles) => {
  const wanted = query.trim().toLowerCase();
  return profiles.find(profile => profile.name.toLowerCase().includes(wanted));
};
