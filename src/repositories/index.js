// DATA LAYER: memilih sumber data. Di claude.ai: database + cadangan JSON. Di GitHub Pages: JSON saja.
import { JsonProjectRepository } from './JsonProjectRepository.js';
import { ClaudeDbProjectRepository } from './ClaudeDbProjectRepository.js';
import { FallbackProjectRepository } from './FallbackProjectRepository.js';

export function createProjectRepository(config) {
  const json = new JsonProjectRepository(config.projectsUrl);
  const inClaude = Boolean(window.claude && window.claude.use);
  return inClaude ? new FallbackProjectRepository(new ClaudeDbProjectRepository(), json) : json;
}
