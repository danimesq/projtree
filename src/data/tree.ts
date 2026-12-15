import type { ProjectEntity, ProjectKind, ProjectNode } from "../types";

export interface ArboristProject extends ProjectEntity {
  id: string;
  children?: ArboristProject[];
}

/**
 * Convert lightweight hierarchy placements into the nested records Arborist
 * consumes. Canonical metadata remains in the entity registry.
 */
export function materializeTree(
  placements: ProjectNode[],
  registry: Record<string, ProjectEntity>,
): ArboristProject[] {
  return placements.map((placement) => {
    const entity = registry[placement.entityId];
    if (!entity) {
      throw new Error(`Unknown project entity: ${placement.entityId}`);
    }

    return {
      ...entity,
      id: placement.id,
      children: placement.children
        ? materializeTree(placement.children, registry)
        : undefined,
    };
  });
}

/** Keep category matches and their ancestor path in the filtered tree. */
export function filterByKind(
  nodes: ArboristProject[],
  kind: ProjectKind | "all",
): ArboristProject[] {
  if (kind === "all") return nodes;

  return nodes.flatMap((node) => {
    const children = node.children ? filterByKind(node.children, kind) : [];
    if (node.kind !== kind && children.length === 0) return [];

    return [{
      ...node,
      children: children.length > 0 ? children : undefined,
    }];
  });
}

/** Case-insensitive name matching used by Arborist's native tree search. */
export function matchesProjectSearch(name: string, term: string): boolean {
  return name.toLocaleLowerCase().includes(term.toLocaleLowerCase());
}
