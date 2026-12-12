// DATA LAYER: membaca proyek dari data/projects.json
// (atau dari <script id="seed"> bila halaman dibuild menjadi satu file).
export class JsonProjectRepository {
  constructor(url) { this.url = url; }

  subscribe(onChange) {
    this._load().then(onChange).catch(() => onChange([]));
    return () => {};
  }

  async _load() {
    const seed = document.getElementById('seed');
    if (seed) return JSON.parse(seed.textContent);
    const res = await fetch(this.url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  }
}
