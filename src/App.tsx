import { useEffect, useMemo, useRef, useState } from "react";
import { ProjectTree } from "./components/ProjectTree";
import { entities, projectTree } from "./data/projects";
import type { ProjectKind } from "./types";
import "./App.css";

const filters: { value: ProjectKind | "all"; label: string }[] = [
  { value: "all", label: "Tudo" },
  { value: "ecosystem", label: "Ecossistemas" },
  { value: "project", label: "Projetos" },
  { value: "product", label: "Produtos" },
  { value: "technology", label: "Tecnologias" },
  { value: "token", label: "Tokens" },
];

function countPlacements(nodes: typeof projectTree): number {
  return nodes.reduce(
    (total, node) => total + 1 + (node.children ? countPlacements(node.children) : 0),
    0,
  );
}

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [kindFilter, setKindFilter] = useState<ProjectKind | "all">("all");
  const [expandSignal, setExpandSignal] = useState(0);
  const [collapseSignal, setCollapseSignal] = useState(0);
  const [treeSize, setTreeSize] = useState({ width: 900, height: 620 });
  const canvasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = canvasRef.current;
    if (!element) return;

    const observer = new ResizeObserver(([entry]) => {
      if (!entry) return;
      setTreeSize({
        width: Math.floor(entry.contentRect.width),
        height: Math.floor(entry.contentRect.height),
      });
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const entityCount = useMemo(() => Object.keys(entities).length, []);
  const placementCount = useMemo(() => countPlacements(projectTree), []);

  return (
    <main className="app-shell">
      <header className="site-header">
        <a className="brand" href="https://perla.ink" aria-label="Perla.ink">
          <span className="brand-mark">✳</span>
          <span>proj<span>tree</span></span>
        </a>
        <span className="header-caption">PERLA ECOSYSTEM MAP</span>
      </header>

      <section className="intro">
        <div className="eyebrow"><span /> UM UNIVERSO DE PROJETOS</div>
        <h1>Ideias conectadas.<br /><span>Um ecossistema inteiro.</span></h1>
        <p className="intro-copy">
          Explore projetos, produtos, tecnologias e tokens do ecossistema Perla.
          Expanda os galhos, descubra conexões e siga os links.
        </p>
        <div className="stats">
          <div><strong>{entityCount}</strong><span>entidades</span></div>
          <div><strong>{placementCount}</strong><span>posições na árvore</span></div>
          <div><strong>5</strong><span>categorias</span></div>
        </div>
      </section>

      <section className="explorer" aria-label="Explorador de projetos">
        <div className="explorer-heading">
          <div>
            <div className="section-kicker">EXPLORADOR</div>
            <h2>Árvore de projetos</h2>
          </div>
          <div className="tree-actions">
            <button type="button" onClick={() => setExpandSignal((value) => value + 1)}>
              Expandir tudo
            </button>
            <button type="button" onClick={() => setCollapseSignal((value) => value + 1)}>
              Recolher tudo
            </button>
          </div>
        </div>

        <div className="toolbar">
          <label className="search-box">
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Buscar projeto, produto, token..."
              aria-label="Buscar na árvore"
            />
            {searchTerm && (
              <button type="button" onClick={() => setSearchTerm("")} aria-label="Limpar busca">×</button>
            )}
          </label>
          <div className="filter-list" aria-label="Filtrar por categoria">
            {filters.map((filter) => (
              <button
                key={filter.value}
                type="button"
                className={kindFilter === filter.value ? "filter-chip active" : "filter-chip"}
                aria-pressed={kindFilter === filter.value}
                onClick={() => setKindFilter(filter.value)}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <div className="tree-panel">
          <div className="tree-panel-topline">
            <span><span className="live-dot" /> MAPA INTERATIVO</span>
            <span>Selecione ▸ para explorar</span>
          </div>
          <div className="tree-viewport" ref={canvasRef}>
            <ProjectTree
              placements={projectTree}
              entities={entities}
              searchTerm={searchTerm}
              kindFilter={kindFilter}
              width={treeSize.width}
              height={treeSize.height}
              expandSignal={expandSignal}
              collapseSignal={collapseSignal}
            />
          </div>
        </div>
        <p className="tree-hint">
          Dica: use a busca para localizar qualquer item. Projetos sem link cadastrado
          aparecem normalmente, e podem receber uma URL no registro de dados.
        </p>
      </section>

      <footer className="site-footer">
        <span>PROJTREE · UM MAPA DO ECOSSISTEMA PERLA</span>
        <a href="https://github.com/danimesq/projtree" target="_blank" rel="noreferrer">Código aberto no GitHub ↗</a>
      </footer>
    </main>
  );
}
