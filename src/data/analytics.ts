// Cookieless analytics (K12 in the positioning review). Nothing loads, and the
// privacy page keeps saying "no analytics", until `siteId` is filled in. Create
// the kjellv.com site in Rybbit, paste its ID here, and both the script and the
// privacy text switch on together. Use the instance's own host if it's
// self-hosted rather than Rybbit's cloud.
export const rybbit = {
  host: 'https://app.rybbit.io',
  siteId: '',
};

export const analyticsOn = rybbit.siteId !== '';
