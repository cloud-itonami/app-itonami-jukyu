import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SupplyDemandSignal } from './SupplyDemandSignal.js';
import type { StressPropagationRun } from './StressPropagationRun.js';
import type { EquilibriumSnapshot } from './EquilibriumSnapshot.js';
import type { OutboxSignal } from './OutboxSignal.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CompanyExposure {
  export type PropertyKeys =
    | 'companyName'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'exposureId'
    | 'exposureRank'
    | 'governanceStatus'
    | 'lastEvaluatedAt'
    | 'runId'
    | 'sectorCode'
    | 'signalId'
    | 'snapshotId'
    | 'stressScore'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly originatingExposure: $SingleLinkAccessor<SupplyDemandSignal>;
    readonly outboxSignals: OutboxSignal.ObjectSet;
    readonly producingRun: $SingleLinkAccessor<StressPropagationRun>;
    readonly reflectedSnapshot: $SingleLinkAccessor<EquilibriumSnapshot>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CompanyName'
     */
    readonly companyName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExposureId'
     */
    readonly exposureId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExposureRank'
     */
    readonly exposureRank: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastEvaluatedAt'
     */
    readonly lastEvaluatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunId'
     */
    readonly runId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SectorCode'
     */
    readonly sectorCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SignalId'
     */
    readonly signalId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SnapshotId'
     */
    readonly snapshotId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StressScore'
     */
    readonly stressScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CompanyExposure, CompanyExposure.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CompanyExposure.Props = keyof CompanyExposure.Props,
  > = $Osdk.Instance<CompanyExposure, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CompanyExposure.Props = keyof CompanyExposure.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CompanyExposure extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CompanyExposure';
  primaryKeyApiName: 'exposureId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CompanyExposure.ObjectSet;
    props: CompanyExposure.Props;
    linksType: CompanyExposure.Links;
    strictProps: CompanyExposure.StrictProps;
    requiredProps: 'exposureId';
    apiName: 'CompanyExposure';
    description: 'A ranked exposure assessment for a company within the supply chain, derived from stress propagation results.';
    displayName: 'Company Exposure Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      originatingExposure: $ObjectMetadata.Link<SupplyDemandSignal, false>;
      outboxSignals: $ObjectMetadata.Link<OutboxSignal, true>;
      producingRun: $ObjectMetadata.Link<StressPropagationRun, false>;
      reflectedSnapshot: $ObjectMetadata.Link<EquilibriumSnapshot, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'exposureId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CompanyName'
       */
      companyName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExposureId'
       */
      exposureId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExposureRank'
       */
      exposureRank: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastEvaluatedAt'
       */
      lastEvaluatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunId'
       */
      runId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SectorCode'
       */
      sectorCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SignalId'
       */
      signalId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SnapshotId'
       */
      snapshotId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StressScore'
       */
      stressScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CompanyExposure';
    status: 'ACTIVE';
    titleProperty: 'exposureId';
    type: 'object';
    visibility: undefined;
  };
}

export const CompanyExposure = {
  type: 'object',
  apiName: 'CompanyExposure',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'exposureId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CompanyExposure',
  },
} satisfies CompanyExposure & { internalDoNotUseMetadata: { rid: string } } as CompanyExposure;
