// CONTROLLER: form kontak. Validasi lalu buka aplikasi email (mailto).
export class ContactController {
  constructor(form, statusEl, email) { this.form = form; this.statusEl = statusEl; this.email = email; }

  start() {
    this.form.addEventListener('submit', (e) => { e.preventDefault(); this.submit(); });
  }

  submit() {
    const data = new FormData(this.form);
    const name = String(data.get('name')).trim();
    const from = String(data.get('email')).trim();
    const msg = String(data.get('msg')).trim();
    if (!name || !/^\S+@\S+\.\S+$/.test(from) || !msg) return this.say('Lengkapi nama, email yang valid, dan pesan.', true);
    this.say(`Membuka aplikasi email Anda. Jika tidak terbuka, kirim langsung ke ${this.email}.`);
    const subject = encodeURIComponent(`Pesan dari ${name} lewat portofolio`);
    const body = encodeURIComponent(`${msg}\n\n${name}\n${from}`);
    location.href = `mailto:${this.email}?subject=${subject}&body=${body}`;
  }

  say(text, isError = false) {
    this.statusEl.className = isError ? 'st err' : 'st';
    this.statusEl.textContent = text;
  }
}
