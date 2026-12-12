// MODEL: bentuk data proyek dan pembersihannya (validasi URL, tipe data).
const safeUrl = (u) => (/^https:\/\//.test(u || '') ? u : '');
const safeImage = (u) => safeUrl(u) || (/^\/_blob\//.test(u || '') ? u : '');

export function toProject(raw = {}) {
  return {
    id: String(raw.id ?? ''),
    title: String(raw.title ?? '').trim(),
    category: String(raw.category ?? '').trim(),
    desc: String(raw.desc ?? '').trim(),
    tags: Array.isArray(raw.tags) ? raw.tags.map(String) : [],
    demo: safeUrl(raw.demo),
    github: safeUrl(raw.github),
    image: safeImage(raw.image),
    order: Number(raw.order) || 0,
  };
}
