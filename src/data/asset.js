// Turns '/images/x.webp' into a path that works both locally and on GitHub Pages,
// where the site lives under /<repo-name>/.
export const asset = (path) => import.meta.env.BASE_URL + path.replace(/^\//, '')
