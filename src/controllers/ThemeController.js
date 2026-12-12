// CONTROLLER: tombol ganti tema terang/gelap.
export class ThemeController {
  constructor(button, root = document.documentElement) { this.button = button; this.root = root; }

  start() {
    this.button.addEventListener('click', () => {
      const current = this.root.getAttribute('data-theme')
        || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      this.root.setAttribute('data-theme', current === 'dark' ? 'light' : 'dark');
    });
  }
}
