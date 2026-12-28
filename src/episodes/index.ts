import type { EpisodeDefinition } from '../governance/types.ts';
import { EP001_EPISODES, EP001_SHORT } from './ep001-data.ts';
import { EP002_EPISODES } from './ep002-data.ts';

export { EP001_EPISODES, EP002_EPISODES };

export const ALL_EPISODES: EpisodeDefinition[] = [...EP001_EPISODES, ...EP002_EPISODES];

export function getEpisodeBySlug(slug: string): EpisodeDefinition {
  return ALL_EPISODES.find((ep) => ep.slug === slug || ep.id === slug) ?? EP001_SHORT;
}
