import { describe, expect, it } from "vitest";
import { entities, projectTree } from "./projects";
import {
  filterByKind,
  matchesProjectSearch,
  materializeTree,
  type ArboristProject,
} from "./tree";

function flatten(nodes: ArboristProject[]): ArboristProject[] {
  return nodes.flatMap((node) => [
    node,
    ...(node.children ? flatten(node.children) : []),
  ]);
}

describe("ProjTree project data", () => {
  it("resolves every placement to a canonical entity", () => {
    const allPlacements = flatten(materializeTree(projectTree, entities));

    for (const placement of allPlacements) {
      expect(entities[placement.entityId]).toBeDefined();
    }
  });

  it("uses unique IDs for every placement", () => {
    const ids = flatten(materializeTree(projectTree, entities)).map((node) => node.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("keeps PLAS gastoken as one entity nested under PLA token", () => {
    const references = flatten(materializeTree(projectTree, entities))
      .filter((node) => node.entityId === "plas-gastoken");

    expect(entities["plas-gastoken"].name).toBe("PLAS gastoken");
    expect(references).toHaveLength(1);
    expect(references[0].id).toBe("node-plas-gastoken");
    const plasmium = flatten(materializeTree(projectTree, entities))
      .find((node) => node.entityId === "plasmium-l2");
    expect(plasmium?.children?.map((node) => node.entityId)).toEqual(["pla-token"]);
    expect(plasmium?.children?.[0].children?.map((node) => node.entityId)).toEqual([
      "plas-gastoken",
    ]);
  });


  it("keeps the four independent initiatives at the forest root", () => {
    const roots = materializeTree(projectTree, entities);

    expect(roots.map((node) => node.entityId)).toEqual([
      "perla-ink",
      "danimesq-com",
      "partido-velho",
      "perla-pink",
    ]);
    expect(roots.find((node) => node.entityId === "perla-ink")?.children
      ?.some((node) => node.entityId === "danimesq-com")).toBe(false);
  });

  it("includes all projects from the supplied hierarchy", () => {
    const names = flatten(materializeTree(projectTree, entities)).map((node) => node.name);

    expect(names).toContain("Plasmmer Accounts");
    expect(names).toContain("Plasmmer 2FAuthentications");
    expect(names).toContain("PokéJourneys");
  });
});

describe("project tree transforms", () => {
  it("filters by category while retaining ancestor paths", () => {
    const filtered = filterByKind(materializeTree(projectTree, entities), "token");
    const visible = flatten(filtered);

    expect(visible.some((node) => node.name === "PLAS gastoken")).toBe(true);
    expect(visible.some((node) => node.name === "Plasmmer")).toBe(true);
    expect(visible.some((node) => node.name === "Pannet")).toBe(true);
    expect(visible.some((node) => node.name === "Frienzy")).toBe(false);
  });

  it("returns the original tree for the all-categories filter", () => {
    const source = materializeTree(projectTree, entities);
    expect(filterByKind(source, "all")).toBe(source);
  });

  it("matches project names without case sensitivity", () => {
    expect(matchesProjectSearch("Plasmmer Accounts", "plasmmer")).toBe(true);
    expect(matchesProjectSearch("PokéJourneys", "poké")).toBe(true);
    expect(matchesProjectSearch("Floflis", "gamlr")).toBe(false);
  });
});
