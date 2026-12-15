import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CompanyExposure } from './CompanyExposure.js';
import type { StressPropagationRun } from './StressPropagationRun.js';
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

export namespace SupplyDemandSignal {
  export type PropertyKeys =
    | 'commodityCode'
    | 'createdAt'
    | 'direction'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'ingestedAt'
    | 'isNormalized'
    | 'runId'
    | 'signalId'
    | 'sourceActorId'
    | 'updatedAt'
    | 'validationDigest'
    | 'volumeUnits';

  export interface Links {
    readonly consumingRun: $SingleLinkAccessor<StressPropagationRun>;
    readonly exposureRecords: CompanyExposure.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CommodityCode'
     */
    readonly commodityCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Direction'
     */
    readonly direction: $PropType['string'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IngestedAt'
     */
    readonly ingestedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsNormalized'
     */
    readonly isNormalized: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunId'
     */
    readonly runId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SignalId'
     */
    readonly signalId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SourceActorId'
     */
    readonly sourceActorId: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VolumeUnits'
     */
    readonly volumeUnits: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SupplyDemandSignal, SupplyDemandSignal.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SupplyDemandSignal.Props = keyof SupplyDemandSignal.Props,
  > = $Osdk.Instance<SupplyDemandSignal, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SupplyDemandSignal.Props = keyof SupplyDemandSignal.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SupplyDemandSignal extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SupplyDemandSignal';
  primaryKeyApiName: 'signalId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SupplyDemandSignal.ObjectSet;
    props: SupplyDemandSignal.Props;
    linksType: SupplyDemandSignal.Links;
    strictProps: SupplyDemandSignal.StrictProps;
    requiredProps: 'signalId';
    apiName: 'SupplyDemandSignal';
    description: 'A normalized supply or demand signal ingested from a domain actor, representing a quantified imbalance at a node in the supply chain.';
    displayName: 'Supply-Demand Signal';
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
      consumingRun: $ObjectMetadata.Link<StressPropagationRun, false>;
      exposureRecords: $ObjectMetadata.Link<CompanyExposure, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'signalId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CommodityCode'
       */
      commodityCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Direction'
       */
      direction: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IngestedAt'
       */
      ingestedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsNormalized'
       */
      isNormalized: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunId'
       */
      runId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SignalId'
       */
      signalId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceActorId'
       */
      sourceActorId: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VolumeUnits'
       */
      volumeUnits: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.SupplyDemandSignal';
    status: 'ACTIVE';
    titleProperty: 'signalId';
    type: 'object';
    visibility: undefined;
  };
}

export const SupplyDemandSignal = {
  type: 'object',
  apiName: 'SupplyDemandSignal',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'signalId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SupplyDemandSignal',
  },
} satisfies SupplyDemandSignal & { internalDoNotUseMetadata: { rid: string } } as SupplyDemandSignal;
