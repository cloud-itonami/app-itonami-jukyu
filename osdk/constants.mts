export const REPO_FULL_NAME = "cloud-itonami/app-itonami-jukyu" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-jukyu-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.jukyusupplydemand" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiJukyu" as const;
export const ONTOLOGY_DISPLAY_NAME = "Jukyu Supply-Demand System-of-Systems" as const;
export const ONTOLOGY_SUMMARY = "Ontology for normalizing cross-domain supply/demand signals, propagating stress through the global supply chain, and ranking company exposure via bounded Pregel computation." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/jukyu-supply-demand-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SupplyDemandSignal": "signalId",
  "CompanyExposure": "exposureId",
  "StressPropagationRun": "runId",
  "EquilibriumSnapshot": "snapshotId",
  "OutboxSignal": "outboxSignalId"
} as const;
export const ACTION_BINDINGS = {
  "upsert-signal": {
    "objectType": "SupplyDemandSignal",
    "primaryKey": "signalId"
  },
  "run-stress-propagation": {
    "objectType": "StressPropagationRun",
    "primaryKey": "runId"
  },
  "rank-company-exposure": {
    "objectType": "CompanyExposure",
    "primaryKey": "exposureId"
  },
  "capture-equilibrium-snapshot": {
    "objectType": "EquilibriumSnapshot",
    "primaryKey": "snapshotId"
  },
  "dispatch-outbox-signal": {
    "objectType": "OutboxSignal",
    "primaryKey": "outboxSignalId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
