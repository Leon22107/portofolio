// DATA LAYER: pakai data utama bila ada isinya, kalau kosong pakai data cadangan.
export class FallbackProjectRepository {
  constructor(primary, fallback) { this.primary = primary; this.fallback = fallback; }

  subscribe(onChange) {
    let main = [];
    let backup = [];
    const emit = () => onChange(main.length ? main : backup);
    const offBackup = this.fallback.subscribe((list) => { backup = list; emit(); });
    const offMain = this.primary.subscribe((list) => { main = list; emit(); });
    return () => { offBackup(); offMain(); };
  }
}
