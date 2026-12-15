import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CompanyExposure } from './CompanyExposure.js';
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

export namespace OutboxSignal {
  export type PropertyKeys =
    | 'createdAt'
    | 'dispatchedAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'exposureId'
    | 'governanceStatus'
    | 'isDelivered'
    | 'outboxSignalId'
    | 'payloadSizeBytes'
    | 'signalType'
    | 'targetCompany'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly triggeringExposure: $SingleLinkAccessor<CompanyExposure>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DispatchedAt'
     */
    readonly dispatchedAt: $PropType['timestamp'] | undefined;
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
    readonly exposureId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsDelivered'
     */
    readonly isDelivered: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OutboxSignalId'
     */
    readonly outboxSignalId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PayloadSizeBytes'
     */
    readonly payloadSizeBytes: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SignalType'
     */
    readonly signalType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetCompany'
     */
    readonly targetCompany: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<OutboxSignal, OutboxSignal.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OutboxSignal.Props = keyof OutboxSignal.Props,
  > = $Osdk.Instance<OutboxSignal, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OutboxSignal.Props = keyof OutboxSignal.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface OutboxSignal extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'OutboxSignal';
  primaryKeyApiName: 'outboxSignalId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: OutboxSignal.ObjectSet;
    props: OutboxSignal.Props;
    linksType: OutboxSignal.Links;
    strictProps: OutboxSignal.StrictProps;
    requiredProps: 'outboxSignalId';
    apiName: 'OutboxSignal';
    description: 'A target-company signal written to the outbox for downstream notification and consumption.';
    displayName: 'Outbox Signal';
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
      triggeringExposure: $ObjectMetadata.Link<CompanyExposure, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'outboxSignalId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DispatchedAt'
       */
      dispatchedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
      exposureId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsDelivered'
       */
      isDelivered: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OutboxSignalId'
       */
      outboxSignalId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PayloadSizeBytes'
       */
      payloadSizeBytes: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SignalType'
       */
      signalType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetCompany'
       */
      targetCompany: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.OutboxSignal';
    status: 'ACTIVE';
    titleProperty: 'outboxSignalId';
    type: 'object';
    visibility: undefined;
  };
}

export const OutboxSignal = {
  type: 'object',
  apiName: 'OutboxSignal',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'outboxSignalId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.OutboxSignal',
  },
} satisfies OutboxSignal & { internalDoNotUseMetadata: { rid: string } } as OutboxSignal;
