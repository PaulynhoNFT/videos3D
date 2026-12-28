import { buildQuantaLab, type EnvironmentHandle } from './quanta-lab.ts';
import { buildSpaceArena } from './space-arena.ts';
import { buildMicroRealm } from './micro-realm.ts';
import type { EnvironmentId } from '../../governance/types.ts';

export type { EnvironmentHandle };

export function buildAllEnvironments(): Record<EnvironmentId, EnvironmentHandle> {
  return {
    quanta_lab: buildQuantaLab(),
    space_arena: buildSpaceArena(),
    micro_realm: buildMicroRealm()
  };
}
