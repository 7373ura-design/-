/**
 * Old addresses and where they now land. Used by next.config.ts and, for the
 * static build on Netlify, written to out/_redirects by scripts/write-redirects.mjs.
 */
/**
 * Short links for QR codes and posts: nami-studio.com.au/f/<code> opens the
 * free-design page tagged with where the visitor came from (GA4 reads the utm_
 * tags; nami.js writes the code into the form). Codes match the 集計 tab of
 * the "NAMI B2C 配布・掲載リスト" sheet. A printed QR keeps working if the page
 * moves: change the destination here, never the code.
 */
const freeDesignSources = {
  flyer: ["japandi_flyer", "nami4_store", "nami4_letterbox"],
  poster: ["poster_north", "poster_east", "poster_cbd"],
  online: ["gbp", "jams", "nichigo", "sekaidaisuki", "ig", "fb_japanese", "fb_local", "fb_page", "other_online"],
};
const freeDesignLinks = Object.entries(freeDesignSources).flatMap(([medium, codes]) =>
  codes.map((code) => ({
    source: `/f/${code}`,
    destination: `/free-design?utm_source=${code}&utm_medium=${medium}&utm_campaign=free_design`,
    permanent: false,
  })),
);

export const redirectList = [
      ...freeDesignLinks,
      // Any other code still lands on the page, tagged with that code
      { source: "/f/:code", destination: "/free-design?utm_source=:code&utm_medium=link&utm_campaign=free_design", permanent: false },
      // Granny flats, ageing-in-place, schools and gardens are no longer offered
      { source: "/services/gardens-and-outdoor", destination: "/nami-home", permanent: true },
      { source: "/ja/services/gardens-and-outdoor", destination: "/ja/nami-home", permanent: true },
      { source: "/zh/services/gardens-and-outdoor", destination: "/zh/nami-home", permanent: true },
      { source: "/services/school-design", destination: "/nami-works", permanent: true },
      { source: "/ja/services/school-design", destination: "/ja/nami-works", permanent: true },
      { source: "/zh/services/school-design", destination: "/zh/nami-works", permanent: true },
      { source: "/nami-nagomi", destination: "/", permanent: true },
      { source: "/services/ageing-in-place", destination: "/nami-home", permanent: true },
      { source: "/guides/ageing-in-place-five-places", destination: "/guides", permanent: true },
      { source: "/ja/nami-nagomi", destination: "/ja", permanent: true },
      { source: "/ja/services/ageing-in-place", destination: "/ja/nami-home", permanent: true },
      { source: "/ja/guides/ageing-in-place-five-places", destination: "/ja/guides", permanent: true },
      { source: "/zh/nami-nagomi", destination: "/zh", permanent: true },
      { source: "/zh/services/ageing-in-place", destination: "/zh/nami-home", permanent: true },
      { source: "/zh/guides/ageing-in-place-five-places", destination: "/zh/guides", permanent: true },
      { source: "/services/granny-flats", destination: "/nami-value", permanent: true },
      { source: "/guides/granny-flat-rules-nsw", destination: "/guides", permanent: true },
      { source: "/ja/services/granny-flats", destination: "/ja/nami-value", permanent: true },
      { source: "/ja/guides/granny-flat-rules-nsw", destination: "/ja/guides", permanent: true },
      { source: "/zh/services/granny-flats", destination: "/zh/nami-value", permanent: true },
      { source: "/zh/guides/granny-flat-rules-nsw", destination: "/zh/guides", permanent: true },
      // Homes and Shops & Offices became the NAMI Home and NAMI Works sites
      { source: "/homes", destination: "/nami-home", permanent: true },
      { source: "/commercial", destination: "/nami-works", permanent: true },
      { source: "/ja/homes", destination: "/ja/nami-home", permanent: true },
      { source: "/ja/commercial", destination: "/ja/nami-works", permanent: true },
      { source: "/zh/homes", destination: "/zh/nami-home", permanent: true },
      { source: "/zh/commercial", destination: "/zh/nami-works", permanent: true },
      { source: "/projects", destination: "/nami-home#projects", permanent: true },
      { source: "/services", destination: "/nami-home#services", permanent: true },
      { source: "/faq", destination: "/nami-home#faq", permanent: true },
      { source: "/ja/faq", destination: "/ja/nami-home#faq", permanent: true },
      { source: "/works/new-lynn-house", destination: "/homes/projects/welcome-home", permanent: true },
      { source: "/works/remuera-renovation", destination: "/homes/projects/old-meets-new", permanent: true },
      { source: "/works/glen-innes-unit", destination: "/homes/projects/living-in-green", permanent: true },
      { source: "/works/hillcrest-house", destination: "/homes/projects/simply-special", permanent: true },
      { source: "/works/:slug", destination: "/homes/projects/:slug", permanent: true },
      { source: "/ja/works/:slug", destination: "/ja/homes/projects/:slug", permanent: true },
      { source: "/contact", destination: "/book", permanent: true },
      // Project pages are named after their Instagram posts
];
