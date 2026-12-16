export const REPO_FULL_NAME = "cloud-itonami/app-itonami-jukyu" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-jukyu-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.jukyusupplydemand" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiJukyu" as const;
export const ONTOLOGY_DISPLAY_NAME = "Jukyu Supply-Demand Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the jukyu system-of-systems actor that normalizes supply/demand signals, runs bounded Pregel stress propagation, ranks company exposure, and dispatches outbox signals." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "jukyuSupplyDemandToRepositoryAnchor",
    "fromObject": "SupplyDemandSignal",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "jukyuSupplyDemandToCanonicalParent",
    "fromObject": "SupplyDemandSignal",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 6 as const;
export const SDK_PACKAGE_NAME = "@itonami/jukyu-supply-demand-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SupplyDemandSignal": "entityId",
  "EquilibriumSnapshot": "entityId",
  "CompanyExposure": "entityId",
  "StressPropagationRun": "entityId",
  "OutboxSignal": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "upsert-signal": {
    "objectType": "SupplyDemandSignal",
    "primaryKey": "entityId"
  },
  "capture-equilibrium-snapshot": {
    "objectType": "EquilibriumSnapshot",
    "primaryKey": "entityId"
  },
  "run-stress-propagation": {
    "objectType": "StressPropagationRun",
    "primaryKey": "entityId"
  },
  "rank-company-exposure": {
    "objectType": "CompanyExposure",
    "primaryKey": "entityId"
  },
  "dispatch-outbox-signal": {
    "objectType": "OutboxSignal",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
