import type { ProjectEntity, ProjectNode } from "../types";

/**
 * Canonical project registry.
 *
 * Keep project metadata here, not in UI components. Add a URL, description,
 * image or tags to an entity when that information is ready to publish.
 */
export const entities: Record<string, ProjectEntity> = {
  "perla-ink": { entityId: "perla-ink", name: "Perla.ink", kind: "ecosystem", url: "https://perla.ink" },
  "danimesq-com": { entityId: "danimesq-com", name: "danimesq.com", kind: "ecosystem", url: "https://danimesq.com" },
  "zoca-prb": { entityId: "zoca-prb", name: "Zoca / PRB", kind: "project" },
  "toylife": { entityId: "toylife", name: "ToyLife", kind: "project" },
  "pitu-oscar": { entityId: "pitu-oscar", name: "Pitu & Oscar", kind: "project" },
  "pokejourneys": { entityId: "pokejourneys", name: "PokéJourneys", kind: "project" },
  "plasmmer": { entityId: "plasmmer", name: "Plasmmer", kind: "ecosystem" },
  "partido-velho": { entityId: "partido-velho", name: "Partido Velho", kind: "project" },
  "pannet": { entityId: "pannet", name: "Pannet", kind: "ecosystem" },
  "gamlr": { entityId: "gamlr", name: "Gamlr", kind: "ecosystem" },
  "floflis": { entityId: "floflis", name: "Floflis", kind: "ecosystem" },
  "pla-token": { entityId: "pla-token", name: "PLA token", kind: "token" },
  "plasmium-l2": { entityId: "plasmium-l2", name: "Plasmium L2", kind: "project" },
  "ploney": { entityId: "ploney", name: "Ploney", kind: "ecosystem" },
  "plasmmer-dev": { entityId: "plasmmer-dev", name: "Plasmmer Dev", kind: "ecosystem" },
  "plasmmer-accounts": { entityId: "plasmmer-accounts", name: "Plasmmer Accounts", kind: "product" },
  "plasmmer-software": { entityId: "plasmmer-software", name: "Plasmmer Software", kind: "ecosystem" },
  "peepr": { entityId: "peepr", name: "Peepr", kind: "project" },
  "frienzy": { entityId: "frienzy", name: "Frienzy", kind: "project" },
  "shatty": { entityId: "shatty", name: "Shatty", kind: "ecosystem" },
  "ogurt": { entityId: "ogurt", name: "Ogurt", kind: "project" },
  "guttye": { entityId: "guttye", name: "Guttye", kind: "project" },
  "farlenster": { entityId: "farlenster", name: "Farlenster", kind: "project" },
  "revealater": { entityId: "revealater", name: "Revealater", kind: "project" },
  "bluemirror": { entityId: "bluemirror", name: "BlueMirror", kind: "project" },
  "socl-token": { entityId: "socl-token", name: "SOCL token", kind: "token" },
  "powla": { entityId: "powla", name: "POWLA", kind: "product" },
  "day-token": { entityId: "day-token", name: "DAY token", kind: "token" },
  "shatty-framework": { entityId: "shatty-framework", name: "Shatty Framework", kind: "technology" },
  "chat-token": { entityId: "chat-token", name: "CHAT token", kind: "token" },
  "orkoin": { entityId: "orkoin", name: "Orkoin", kind: "token" },
  "frameworkjs": { entityId: "frameworkjs", name: "FrameworkJS", kind: "technology" },
  "fmwk-blogger": { entityId: "fmwk-blogger", name: "FMWKBlogger", kind: "product" },
  "fmwk-tumblr": { entityId: "fmwk-tumblr", name: "FMWKTumblr", kind: "product" },
  "fmwk-hugo": { entityId: "fmwk-hugo", name: "FMWKHugo", kind: "product" },
  "fmwk-flutter": { entityId: "fmwk-flutter", name: "FMWKFlutter", kind: "product" },
  "fmwk-web3": { entityId: "fmwk-web3", name: "FMWKWeb3", kind: "product" },
  "fmwk-construct": { entityId: "fmwk-construct", name: "FMWK-for-Construct2/3", kind: "product" },
  "petmal": { entityId: "petmal", name: "Petmal", kind: "project" },
  "runny-car": { entityId: "runny-car", name: "Runny Car", kind: "product" },
  "songbit-guess": { entityId: "songbit-guess", name: "Songbit Guess", kind: "product" },
  "game-token": { entityId: "game-token", name: "GAME token", kind: "token" },
  "gamlr-onchain": { entityId: "gamlr-onchain", name: "Gamlr Onchain", kind: "project" },
  "floflis-os": { entityId: "floflis-os", name: "Floflis OS", kind: "product" },
  "floflis-distros": { entityId: "floflis-distros", name: "Floflis Distros", kind: "product" },
  "unistore": { entityId: "unistore", name: "UniStore", kind: "product" },
  "floflis-tools": { entityId: "floflis-tools", name: "Floflis Tools", kind: "ecosystem" },
  "flo-token": { entityId: "flo-token", name: "FLO token", kind: "token" },
  "witchlink": { entityId: "witchlink", name: "Witchlink", kind: "product" },
  "online": { entityId: "online", name: "Online", kind: "product" },
  "plas-gastoken": { entityId: "plas-gastoken", name: "PLAS gastoken", kind: "token", description: "Shared entity referenced by PLA token and Plasmium L2." },
  "plasmmer-wallet": { entityId: "plasmmer-wallet", name: "Plasmmer Wallet", kind: "product" },
  "plasmmer-vault": { entityId: "plasmmer-vault", name: "Plasmmer Vault", kind: "product" },
  "plasmium-reserve": { entityId: "plasmium-reserve", name: "Plasmium Collateralized Reserve", kind: "product" },
  "plasmmer-names": { entityId: "plasmmer-names", name: "Plasmmer Names", kind: "product" },
  "pehtml": { entityId: "pehtml", name: "PEHTML", kind: "technology" },
  "dml": { entityId: "dml", name: "DML", kind: "technology" },
  "web3-updater": { entityId: "web3-updater", name: "Web3Updater", kind: "product" },
  "plasmmer-2fa": { entityId: "plasmmer-2fa", name: "Plasmmer 2FAuthentications", kind: "product" },
};

/**
 * Tree placements are separate from entities. The same entity can appear in
 * multiple branches by using a different node id and the same entityId.
 */
export const projectTree: ProjectNode[] = [
  {
    id: "root-perla",
    entityId: "perla-ink",
    children: [
      {
        id: "branch-danimesq",
        entityId: "danimesq-com",
        children: [
          {
            id: "branch-plasmmer",
            entityId: "plasmmer",
            children: [
              {
                id: "branch-pannet",
                entityId: "pannet",
                children: [
                  { id: "node-peepr", entityId: "peepr", children: [{ id: "node-powla", entityId: "powla" }] },
                  { id: "node-frienzy", entityId: "frienzy" },
                  {
                    id: "node-shatty",
                    entityId: "shatty",
                    children: [
                      { id: "node-day-token", entityId: "day-token" },
                      { id: "node-shatty-framework", entityId: "shatty-framework" },
                      { id: "node-chat-token", entityId: "chat-token" },
                    ],
                  },
                  { id: "node-ogurt", entityId: "ogurt", children: [{ id: "node-orkoin", entityId: "orkoin" }] },
                  { id: "node-guttye", entityId: "guttye" },
                  { id: "node-farlenster", entityId: "farlenster" },
                  { id: "node-revealater", entityId: "revealater" },
                  { id: "node-bluemirror", entityId: "bluemirror" },
                  { id: "node-socl-token", entityId: "socl-token" },
                ],
              },
              {
                id: "branch-gamlr",
                entityId: "gamlr",
                children: [
                  { id: "node-petmal", entityId: "petmal" },
                  { id: "node-runny-car", entityId: "runny-car" },
                  { id: "node-songbit-guess", entityId: "songbit-guess" },
                  { id: "node-game-token", entityId: "game-token" },
                  { id: "node-gamlr-onchain", entityId: "gamlr-onchain" },
                ],
              },
              {
                id: "branch-floflis",
                entityId: "floflis",
                children: [
                  { id: "node-floflis-os", entityId: "floflis-os" },
                  { id: "node-floflis-distros", entityId: "floflis-distros" },
                  { id: "node-unistore", entityId: "unistore" },
                  {
                    id: "node-floflis-tools",
                    entityId: "floflis-tools",
                    children: [
                      { id: "node-witchlink", entityId: "witchlink" },
                      { id: "node-online", entityId: "online" },
                    ],
                  },
                  { id: "node-flo-token", entityId: "flo-token" },
                ],
              },
              {
                id: "branch-pla-token",
                entityId: "pla-token",
                children: [{ id: "ref-plas-from-pla", entityId: "plas-gastoken" }],
              },
              {
                id: "branch-plasmium",
                entityId: "plasmium-l2",
                children: [{ id: "ref-plas-from-plasmium", entityId: "plas-gastoken" }],
              },
              {
                id: "branch-ploney",
                entityId: "ploney",
                children: [
                  { id: "node-plasmmer-wallet", entityId: "plasmmer-wallet" },
                  { id: "node-plasmmer-vault", entityId: "plasmmer-vault" },
                  { id: "node-plasmium-reserve", entityId: "plasmium-reserve" },
                  { id: "node-plasmmer-names", entityId: "plasmmer-names" },
                ],
              },
              {
                id: "branch-plasmmer-dev",
                entityId: "plasmmer-dev",
                children: [
                  {
                    id: "node-frameworkjs",
                    entityId: "frameworkjs",
                    children: [
                      { id: "node-fmwk-blogger", entityId: "fmwk-blogger" },
                      { id: "node-fmwk-tumblr", entityId: "fmwk-tumblr" },
                      { id: "node-fmwk-hugo", entityId: "fmwk-hugo" },
                      { id: "node-fmwk-flutter", entityId: "fmwk-flutter" },
                      { id: "node-fmwk-web3", entityId: "fmwk-web3" },
                      { id: "node-fmwk-construct", entityId: "fmwk-construct" },
                    ],
                  },
                  { id: "node-pehtml", entityId: "pehtml" },
                  { id: "node-dml", entityId: "dml" },
                  { id: "node-web3-updater", entityId: "web3-updater" },
                ],
              },
              { id: "node-plasmmer-accounts", entityId: "plasmmer-accounts" },
              {
                id: "branch-plasmmer-software",
                entityId: "plasmmer-software",
                children: [{ id: "node-plasmmer-2fa", entityId: "plasmmer-2fa" }],
              },
            ],
          },
          { id: "node-partido-velho", entityId: "partido-velho" },
        ],
      },
      { id: "node-zoca-prb", entityId: "zoca-prb" },
      { id: "node-toylife", entityId: "toylife" },
      { id: "node-pitu-oscar", entityId: "pitu-oscar" },
      { id: "node-pokejourneys", entityId: "pokejourneys" },
    ],
  },
];
