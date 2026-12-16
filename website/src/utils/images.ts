// Builds an Unsplash photo URL at a given width (for the page header photos).
// Photos: Unsplash (free to use under the Unsplash License).
export const unsplash = (id: string, width = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`
