// CONTROLLER: menghubungkan service proyek dengan view-nya.
export class ProjectController {
  constructor(service, projectView, statsView) {
    this.service = service; this.projectView = projectView; this.statsView = statsView;
  }

  start() {
    this.service.watch(({ projects, count }) => {
      this.projectView.render(projects);
      this.statsView.render(count);
    });
  }
}
