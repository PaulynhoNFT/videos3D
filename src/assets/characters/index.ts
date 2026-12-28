import { buildNova, type CharacterRig } from './build-nova.ts';
import { buildKip } from './build-kip.ts';
import { buildBit9 } from './build-bit9.ts';
import type { CharacterSlug } from '../../governance/types.ts';

export type { CharacterRig };

export function buildAllCharacters(): Record<CharacterSlug, CharacterRig> {
  return {
    nova: buildNova(),
    kip: buildKip(),
    bit9: buildBit9()
  };
}
