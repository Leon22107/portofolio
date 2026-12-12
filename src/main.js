// COMPOSITION ROOT: merakit semua layer. Hanya file ini yang tahu implementasi mana yang dipakai.
import { config } from './config.js';
import { $ } from './views/dom.js';
import { createProjectRepository } from './repositories/index.js';
import { ProjectService } from './services/ProjectService.js';
import { ProjectView } from './views/ProjectView.js';
import { StatsView } from './views/StatsView.js';
import { ProjectController } from './controllers/ProjectController.js';
import { ContactController } from './controllers/ContactController.js';
import { ThemeController } from './controllers/ThemeController.js';

const service = new ProjectService(createProjectRepository(config));
new ProjectController(service, new ProjectView($('#wg')), new StatsView($('#pn'), $('#pl'))).start();
new ContactController($('#f'), $('#st'), config.contactEmail).start();
new ThemeController($('#th')).start();

// Link placeholder (href="#") tidak melompat ke atas halaman.
document.querySelectorAll('a[href="#"]').forEach((a) => a.addEventListener('click', (e) => e.preventDefault()));
