// VIEW: kotak statistik ketiga di hero. Menampilkan jumlah proyek bila ada, kalau tidak "Laravel".
export class StatsView {
  constructor(valueEl, labelEl) {
    this.valueEl = valueEl;
    this.labelEl = labelEl;
    this.defaults = [valueEl.textContent, labelEl.textContent];
  }

  render(count) {
    const [value, label] = count ? [String(count), 'Project'] : this.defaults;
    this.valueEl.textContent = value;
    this.labelEl.textContent = label;
  }
}
