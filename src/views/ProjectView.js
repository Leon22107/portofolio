// VIEW: menggambar kartu proyek ke dalam grid #wg.
import { el } from './dom.js';

export class ProjectView {
  constructor(root) { this.root = root; }

  render(projects) {
    this.root.textContent = '';
    if (!projects.length) this.root.appendChild(el('p', 'empty', 'Proyek akan segera ditampilkan di sini.'));
    projects.forEach((p) => this.root.appendChild(this.card(p)));
  }

  card(p) {
    const thumb = el('div', 'th', p.title.charAt(0).toUpperCase());
    if (p.image) {
      const img = el('img');
      img.src = p.image; img.alt = p.title; img.loading = 'lazy';
      thumb.textContent = '';
      thumb.appendChild(img);
    }
    const body = el('div', 'wb');
    if (p.category) body.appendChild(el('small', null, p.category));
    body.appendChild(el('h3', null, p.title));
    if (p.desc) body.appendChild(el('p', null, p.desc));
    if (p.tags.length) {
      const tags = el('ul', 'tg');
      p.tags.forEach((t) => tags.appendChild(el('li', null, t)));
      body.appendChild(tags);
    }
    const links = el('div', 'lk');
    [['demo', 'Demo'], ['github', 'GitHub']].forEach(([key, label]) => {
      if (!p[key]) return;
      const a = el('a', 'btn sm', label);
      a.href = p[key]; a.target = '_blank'; a.rel = 'noopener';
      links.appendChild(a);
    });
    if (links.children.length) body.appendChild(links);
    const card = el('article', 'wc');
    card.append(thumb, body);
    return card;
  }
}
