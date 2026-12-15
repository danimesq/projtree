import { useEffect, useMemo, useRef } from "react";
import { Tree, type NodeRendererProps, type TreeApi } from "react-arborist";
import type { ProjectEntity, ProjectKind, ProjectNode } from "../types";
import "./ProjectTree.css";

interface ArboristProject extends ProjectEntity {
  id: string;
  children?: ArboristProject[];
}

interface ProjectTreeProps {
  placements: ProjectNode[];
  entities: Record<string, ProjectEntity>;
  searchTerm: string;
  kindFilter: ProjectKind | "all";
  height: number;
  width: number;
  expandSignal: number;
  collapseSignal: number;
}

const kindLabels: Record<ProjectKind, string> = {
  ecosystem: "Ecossistema",
  project: "Projeto",
  product: "Produto",
  technology: "Tecnologia",
  token: "Token",
};

function materializeTree(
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

/** Keep matching categories and all their ancestors in the visible tree. */
function filterByKind(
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

function ProjectNodeRow({ node, style, dragHandle }: NodeRendererProps<ArboristProject>) {
  const project = node.data;
  const hasChildren = node.isInternal;

  return (
    <div
      ref={dragHandle}
      style={style}
      className={`project-row ${node.isSelected ? "is-selected" : ""}`}
    >
      <button
        className="tree-toggle"
        type="button"
        aria-label={hasChildren ? (node.isOpen ? "Recolher ramificação" : "Expandir ramificação") : "Projeto sem subprojetos"}
        aria-expanded={hasChildren ? node.isOpen : undefined}
        disabled={!hasChildren}
        onClick={(event) => {
          event.stopPropagation();
          if (hasChildren) node.toggle();
        }}
      >
        {hasChildren ? (node.isOpen ? "▾" : "▸") : <span className="leaf-dot" />}
      </button>

      {project.image ? (
        <img className="project-image" src={project.image} alt="" loading="lazy" />
      ) : null}

      <span className={`kind-icon kind-${project.kind}`} aria-hidden="true">
        {project.kind === "ecosystem" ? "✳" :
          project.kind === "token" ? "◈" :
          project.kind === "technology" ? "⌘" :
          project.kind === "product" ? "◇" : "◆"}
      </span>

      <div className="project-row-copy">
        <span className="project-name">{project.name}</span>
        {project.description && <span className="project-description">{project.description}</span>}
        {project.tags && project.tags.length > 0 && (
          <span className="project-tags">
            {project.tags.slice(0, 2).map((tag) => <span key={tag}>{tag}</span>)}
          </span>
        )}
      </div>

      <span className={`kind-badge badge-${project.kind}`}>{kindLabels[project.kind]}</span>

      {project.url ? (
        <a
          className="external-link"
          href={project.url}
          target="_blank"
          rel="noreferrer"
          aria-label={`Abrir ${project.name} em uma nova aba`}
          onClick={(event) => event.stopPropagation()}
        >
          ↗
        </a>
      ) : null}
    </div>
  );
}

export function ProjectTree({
  placements,
  entities,
  searchTerm,
  kindFilter,
  height,
  width,
  expandSignal,
  collapseSignal,
}: ProjectTreeProps) {
  const treeRef = useRef<TreeApi<ArboristProject> | null>(null);

  useEffect(() => {
    if (expandSignal > 0) treeRef.current?.openAll();
  }, [expandSignal]);

  useEffect(() => {
    if (collapseSignal > 0) treeRef.current?.closeAll();
  }, [collapseSignal]);

  const treeData = useMemo(
    () => filterByKind(materializeTree(placements, entities), kindFilter),
    [placements, entities, kindFilter],
  );

  return (
    <div className="tree-canvas">
      <Tree<ArboristProject>
        ref={treeRef}
        data={treeData}
        width={Math.max(width, 280)}
        height={height}
        rowHeight={58}
        indent={22}
        overscanCount={8}
        openByDefault={false}
        searchTerm={searchTerm}
        searchMatch={(node, term) =>
          node.data.name.toLocaleLowerCase().includes(term.toLocaleLowerCase())
        }
        disableDrag
        disableDrop
        disableEdit
        disableMultiSelection
      >
        {ProjectNodeRow}
      </Tree>
    </div>
  );
}
