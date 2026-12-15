import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace upsertSignal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    commodityCode: {
      displayName: 'CommodityCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    direction: {
      displayName: 'Direction';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ingestedAt: {
      displayName: 'IngestedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    isNormalized: {
      displayName: 'IsNormalized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    runId: {
      displayName: 'RunId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    signalId: {
      displayName: 'SignalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceActorId: {
      displayName: 'SourceActorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    volumeUnits: {
      displayName: 'VolumeUnits';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Ingest or update a normalized supply/demand signal from a domain actor into the system.
   */
  export interface Params {
    readonly commodityCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly direction?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ingestedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly isNormalized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly runId?: ActionParam.PrimitiveType<'string'> | null;

    readonly signalId: ActionParam.PrimitiveType<'string'>;

    readonly sourceActorId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly volumeUnits: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingest or update a normalized supply/demand signal from a domain actor into the system.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: upsertSignal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<upsertSignal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ingest or update a normalized supply/demand signal from a domain actor into the system.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} commodityCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [direction]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [ingestedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} [isNormalized]
 * @param {ActionParam.PrimitiveType<"string">} [runId]
 * @param {ActionParam.PrimitiveType<"string">} signalId
 * @param {ActionParam.PrimitiveType<"string">} sourceActorId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} volumeUnits
 */
export interface upsertSignal extends ActionDefinition<upsertSignal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'upsertSignal';
    description: 'Ingest or update a normalized supply/demand signal from a domain actor into the system.';
    displayName: 'Upsert Supply-Demand Signal';
    modifiedEntities: {
      SupplyDemandSignal: {
        created: true;
        modified: false;
      };
    };
    parameters: upsertSignal.ParamsDefinition;
    rid: 'ri.action.upsert-signal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'upsert-signal';

    signatures: upsertSignal.Signatures;
  };
  apiName: 'upsertSignal';
  type: 'action';
  unsanitizedApiName: 'upsert-signal';
  osdkMetadata: typeof $osdkMetadata;
}

export const upsertSignal: upsertSignal = {
  apiName: 'upsertSignal',
  type: 'action',
  unsanitizedApiName: 'upsert-signal',
  osdkMetadata: $osdkMetadata,
};
