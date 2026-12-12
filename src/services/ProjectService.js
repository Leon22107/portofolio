// SERVICE LAYER: aturan bisnis. Bersihkan, buang yang tidak valid, urutkan, hitung jumlah.
import { toProject } from '../models/Project.js';

export class ProjectService {
  constructor(repository) { this.repository = repository; }

  watch(onChange) {
    return this.repository.subscribe((rawList) => {
      const projects = rawList
        .map(toProject)
        .filter((p) => p.title)
        .sort((a, b) => a.order - b.order);
      onChange({ projects, count: projects.length });
    });
  }
}
