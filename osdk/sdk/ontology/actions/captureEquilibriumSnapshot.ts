import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace captureEquilibriumSnapshot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capturedAt: {
      displayName: 'CapturedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dominantCommodity: {
      displayName: 'DominantCommodity';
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
    globalBalanceScore: {
      displayName: 'GlobalBalanceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    imbalancedNodeCount: {
      displayName: 'ImbalancedNodeCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    snapshotId: {
      displayName: 'SnapshotId';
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
  };

  /**
   * Record a point-in-time equilibrium snapshot of the global supply-demand network.
   */
  export interface Params {
    readonly capturedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dominantCommodity?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly globalBalanceScore: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly imbalancedNodeCount: ActionParam.PrimitiveType<'integer'>;

    readonly snapshotId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a point-in-time equilibrium snapshot of the global supply-demand network.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: captureEquilibriumSnapshot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<captureEquilibriumSnapshot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a point-in-time equilibrium snapshot of the global supply-demand network.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} capturedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [dominantCommodity]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} globalBalanceScore
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} imbalancedNodeCount
 * @param {ActionParam.PrimitiveType<"string">} snapshotId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface captureEquilibriumSnapshot extends ActionDefinition<captureEquilibriumSnapshot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'captureEquilibriumSnapshot';
    description: 'Record a point-in-time equilibrium snapshot of the global supply-demand network.';
    displayName: 'Capture Equilibrium Snapshot';
    modifiedEntities: {
      EquilibriumSnapshot: {
        created: true;
        modified: false;
      };
    };
    parameters: captureEquilibriumSnapshot.ParamsDefinition;
    rid: 'ri.action.capture-equilibrium-snapshot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'capture-equilibrium-snapshot';

    signatures: captureEquilibriumSnapshot.Signatures;
  };
  apiName: 'captureEquilibriumSnapshot';
  type: 'action';
  unsanitizedApiName: 'capture-equilibrium-snapshot';
  osdkMetadata: typeof $osdkMetadata;
}

export const captureEquilibriumSnapshot: captureEquilibriumSnapshot = {
  apiName: 'captureEquilibriumSnapshot',
  type: 'action',
  unsanitizedApiName: 'capture-equilibrium-snapshot',
  osdkMetadata: $osdkMetadata,
};
