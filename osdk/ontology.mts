import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-jukyu under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSupplyDemandSignal = defineObject({
  apiName: "SupplyDemandSignal",
  displayName: "Supply-Demand Signal",
  pluralDisplayName: "Supply-Demand Signals",
  description: "A normalized supply or demand signal ingested from a domain actor, representing a quantified imbalance at a node in the supply chain.",
  primaryKeyPropertyApiName: "signalId",
  titlePropertyApiName: "signalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    signalId: str(),
    sourceActorId: str(),
    commodityCode: str(),
    volumeUnits: dbl(),
    direction: str(),
    ingestedAt: ts(),
    isNormalized: bool(),
    runId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompanyExposure = defineObject({
  apiName: "CompanyExposure",
  displayName: "Company Exposure Record",
  pluralDisplayName: "Company Exposure Records",
  description: "A ranked exposure assessment for a company within the supply chain, derived from stress propagation results.",
  primaryKeyPropertyApiName: "exposureId",
  titlePropertyApiName: "exposureId",
  implementsInterfaces: interfaceMapping,
  properties: {
    exposureId: str(),
    companyName: str(),
    exposureRank: int(),
    stressScore: dbl(),
    sectorCode: str(),
    lastEvaluatedAt: ts(),
    signalId: str(),
    runId: str(),
    snapshotId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStressPropagationRun = defineObject({
  apiName: "StressPropagationRun",
  displayName: "Stress Propagation Run",
  pluralDisplayName: "Stress Propagation Runs",
  description: "A single bounded Pregel execution that propagates shock signals through the supply chain graph.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    startedAt: ts(),
    completedAt: ts(),
    maxIterations: int(),
    iterationsExecuted: int(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquilibriumSnapshot = defineObject({
  apiName: "EquilibriumSnapshot",
  displayName: "Equilibrium Snapshot",
  pluralDisplayName: "Equilibrium Snapshots",
  description: "A point-in-time snapshot of supply-demand equilibrium across the global network.",
  primaryKeyPropertyApiName: "snapshotId",
  titlePropertyApiName: "snapshotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    snapshotId: str(),
    capturedAt: ts(),
    globalBalanceScore: dbl(),
    imbalancedNodeCount: int(),
    dominantCommodity: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOutboxSignal = defineObject({
  apiName: "OutboxSignal",
  displayName: "Outbox Signal",
  pluralDisplayName: "Outbox Signals",
  description: "A target-company signal written to the outbox for downstream notification and consumption.",
  primaryKeyPropertyApiName: "outboxSignalId",
  titlePropertyApiName: "outboxSignalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    outboxSignalId: str(),
    targetCompany: str(),
    signalType: str(),
    payloadSizeBytes: int(),
    dispatchedAt: ts(),
    isDelivered: bool(),
    exposureId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSignalOriginatesFromActor = defineLink({
  apiName: "signalOriginatesFromActor",
  one: {
    object: objSupplyDemandSignal,
    metadata: {
      apiName: "exposureRecords",
      displayName: "exposureRecords",
      pluralDisplayName: "exposureRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompanyExposure,
    metadata: {
      apiName: "originatingExposure",
      displayName: "originatingExposure",
      pluralDisplayName: "originatingExposure",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "signalId",
});

export const linkRunProducesExposure = defineLink({
  apiName: "runProducesExposure",
  one: {
    object: objStressPropagationRun,
    metadata: {
      apiName: "exposureRecords",
      displayName: "exposureRecords",
      pluralDisplayName: "exposureRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompanyExposure,
    metadata: {
      apiName: "producingRun",
      displayName: "producingRun",
      pluralDisplayName: "producingRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkRunConsumesSignals = defineLink({
  apiName: "runConsumesSignals",
  one: {
    object: objStressPropagationRun,
    metadata: {
      apiName: "inputSignals",
      displayName: "inputSignals",
      pluralDisplayName: "inputSignals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyDemandSignal,
    metadata: {
      apiName: "consumingRun",
      displayName: "consumingRun",
      pluralDisplayName: "consumingRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkSnapshotReflectsExposure = defineLink({
  apiName: "snapshotReflectsExposure",
  one: {
    object: objEquilibriumSnapshot,
    metadata: {
      apiName: "exposureRecords",
      displayName: "exposureRecords",
      pluralDisplayName: "exposureRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompanyExposure,
    metadata: {
      apiName: "reflectedSnapshot",
      displayName: "reflectedSnapshot",
      pluralDisplayName: "reflectedSnapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "snapshotId",
});

export const linkExposureTriggersOutbox = defineLink({
  apiName: "exposureTriggersOutbox",
  one: {
    object: objCompanyExposure,
    metadata: {
      apiName: "outboxSignals",
      displayName: "outboxSignals",
      pluralDisplayName: "outboxSignals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOutboxSignal,
    metadata: {
      apiName: "triggeringExposure",
      displayName: "triggeringExposure",
      pluralDisplayName: "triggeringExposure",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "exposureId",
});

export const actionUpsertSignal = defineCreateObjectAction({
  objectType: objSupplyDemandSignal,
  apiName: "upsert-signal",
  displayName: "Upsert Supply-Demand Signal",
  description: "Ingest or update a normalized supply/demand signal from a domain actor into the system.",
  status: "active",
  parameterConfiguration: {
    signalId: reqStr(),
    sourceActorId: reqStr(),
    commodityCode: reqStr(),
    volumeUnits: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunStressPropagation = defineCreateObjectAction({
  objectType: objStressPropagationRun,
  apiName: "run-stress-propagation",
  displayName: "Run Stress Propagation",
  description: "Initiate a bounded Pregel stress propagation run over the current supply chain graph.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    maxIterations: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRankCompanyExposure = defineCreateObjectAction({
  objectType: objCompanyExposure,
  apiName: "rank-company-exposure",
  displayName: "Rank Company Exposure",
  description: "Recompute and rank company exposure scores based on the latest propagation results.",
  status: "active",
  parameterConfiguration: {
    exposureId: reqStr(),
    companyName: reqStr(),
    exposureRank: reqInt(),
    stressScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureEquilibriumSnapshot = defineCreateObjectAction({
  objectType: objEquilibriumSnapshot,
  apiName: "capture-equilibrium-snapshot",
  displayName: "Capture Equilibrium Snapshot",
  description: "Record a point-in-time equilibrium snapshot of the global supply-demand network.",
  status: "active",
  parameterConfiguration: {
    snapshotId: reqStr(),
    capturedAt: reqTs(),
    globalBalanceScore: reqDbl(),
    imbalancedNodeCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchOutboxSignal = defineCreateObjectAction({
  objectType: objOutboxSignal,
  apiName: "dispatch-outbox-signal",
  displayName: "Dispatch Outbox Signal",
  description: "Write a target-company notification signal to the outbox for downstream delivery.",
  status: "active",
  parameterConfiguration: {
    outboxSignalId: reqStr(),
    targetCompany: reqStr(),
    signalType: reqStr(),
    payloadSizeBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
