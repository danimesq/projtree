export type ProjectKind =
  | "ecosystem"
  | "project"
  | "product"
  | "technology"
  | "token";

export interface ProjectEntity {
  /** Stable identity shared by every appearance of this entity. */
  entityId: string;
  name: string;
  kind: ProjectKind;
  description?: string;
  url?: string;
  image?: string;
  tags?: string[];
}

export interface ProjectNode {
  /** Unique identity for this placement in the tree. */
  id: string;
  /** Canonical entity identity. Multiple nodes may point to the same entity. */
  entityId: string;
  children?: ProjectNode[];
}
