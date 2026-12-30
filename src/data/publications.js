// The general resume mentions an Auto-Vision paper. Supply verified details
// before enabling it. DOI is optional for publications that do not have one.
export const publications = [
  {
    enabled: false,
    title: "",
    venue: "",
    date: "",
    authors: [],
    doi: "",
    url: "",
  },
];

export const visiblePublications = publications.filter((publication) =>
  publication.enabled && publication.title && publication.venue &&
  publication.date && publication.authors.length > 0 && publication.url
);
