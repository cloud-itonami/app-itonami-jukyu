import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSupplyDemandSignal = defineObject({
  apiName: "SupplyDemandSignal",
  displayName: "Supply-Demand Signal",
  pluralDisplayName: "Supply-Demand Signals",
  description: "Normalized supply or demand signal ingested from a domain actor and adapted into the jukyu equilibrium model.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceActorId: str(),
    signalType: str(),
    volume: dbl(),
    ingestedAt: ts(),
    normalized: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquilibriumSnapshot = defineObject({
  apiName: "EquilibriumSnapshot",
  displayName: "Equilibrium Snapshot",
  pluralDisplayName: "Equilibrium Snapshots",
  description: "Point-in-time capture of the supply-demand equilibrium state computed by the Pregel graph engine.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    snapshotTimestamp: ts(),
    balanceRatio: dbl(),
    stressLevel: dbl(),
    pregelIterations: int(),
    converged: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompanyExposure = defineObject({
  apiName: "CompanyExposure",
  displayName: "Company Exposure",
  pluralDisplayName: "Company Exposures",
  description: "Ranked exposure profile for a company derived from stress propagation results across the supply chain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    companyName: str(),
    exposureRank: int(),
    exposureScore: dbl(),
    lastRankedAt: ts(),
    isCritical: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStressPropagationRun = defineObject({
  apiName: "StressPropagationRun",
  displayName: "Stress Propagation Run",
  pluralDisplayName: "Stress Propagation Runs",
  description: "Record of a bounded Pregel stress propagation execution over the supply chain graph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    startedAt: ts(),
    completedAt: ts(),
    shockCount: int(),
    maxPropagationDepth: int(),
    status: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOutboxSignal = defineObject({
  apiName: "OutboxSignal",
  displayName: "Outbox Signal",
  pluralDisplayName: "Outbox Signals",
  description: "Target-company signal written to the outbox for downstream dispatch to domain actors.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    targetActorId: str(),
    payloadDigest: str(),
    dispatchedAt: ts(),
    retryCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSignalFeedsSnapshot = defineLink({
  apiName: "signalFeedsSnapshot",
  one: {
    object: objSupplyDemandSignal,
    metadata: {
      apiName: "snapshots",
      displayName: "snapshots",
      pluralDisplayName: "snapshots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEquilibriumSnapshot,
    metadata: {
      apiName: "sourceSignals",
      displayName: "sourceSignals",
      pluralDisplayName: "sourceSignals",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSnapshotDrivesPropagation = defineLink({
  apiName: "snapshotDrivesPropagation",
  one: {
    object: objEquilibriumSnapshot,
    metadata: {
      apiName: "propagationRuns",
      displayName: "propagationRuns",
      pluralDisplayName: "propagationRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStressPropagationRun,
    metadata: {
      apiName: "drivingSnapshot",
      displayName: "drivingSnapshot",
      pluralDisplayName: "drivingSnapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPropagationYieldsExposure = defineLink({
  apiName: "propagationYieldsExposure",
  one: {
    object: objStressPropagationRun,
    metadata: {
      apiName: "exposures",
      displayName: "exposures",
      pluralDisplayName: "exposures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompanyExposure,
    metadata: {
      apiName: "sourceRun",
      displayName: "sourceRun",
      pluralDisplayName: "sourceRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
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
  manyForeignKeyProperty: "entityId",
});

export const linkSignalOriginatesFromActor = defineLink({
  apiName: "signalOriginatesFromActor",
  one: {
    object: objSupplyDemandSignal,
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
      apiName: "originatingSignal",
      displayName: "originatingSignal",
      pluralDisplayName: "originatingSignal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "jukyuSupplyDemandToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "jukyuSupplyDemandGovernedRecords",
      displayName: "jukyuSupplyDemandGovernedRecords",
      pluralDisplayName: "jukyuSupplyDemandGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyDemandSignal,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "jukyuSupplyDemandToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "jukyuSupplyDemandDomainItems",
      displayName: "jukyuSupplyDemandDomainItems",
      pluralDisplayName: "jukyuSupplyDemandDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyDemandSignal,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionUpsertSignal = defineCreateObjectAction({
  objectType: objSupplyDemandSignal,
  apiName: "upsert-signal",
  displayName: "Upsert Supply-Demand Signal",
  description: "Create or update a normalized supply-demand signal ingested from a domain actor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceActorId: reqStr(),
    signalType: reqStr(),
    volume: reqDbl(),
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
  description: "Record a point-in-time equilibrium state computed by the Pregel graph engine.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    snapshotTimestamp: reqTs(),
    balanceRatio: reqDbl(),
    stressLevel: reqDbl(),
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
  description: "Initiate a bounded Pregel stress propagation run over the supply chain graph.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    shockCount: reqInt(),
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
  description: "Compute and persist the ranked exposure profile for companies from propagation results.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    companyName: reqStr(),
    exposureRank: reqInt(),
    exposureScore: reqDbl(),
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
  description: "Write a target-company signal to the outbox for downstream dispatch to domain actors.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    targetActorId: reqStr(),
    payloadDigest: reqStr(),
    dispatchedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
