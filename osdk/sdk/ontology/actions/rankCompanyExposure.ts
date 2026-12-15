import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace rankCompanyExposure {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    companyName: {
      displayName: 'CompanyName';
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
    exposureId: {
      displayName: 'ExposureId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    exposureRank: {
      displayName: 'ExposureRank';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastEvaluatedAt: {
      displayName: 'LastEvaluatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    runId: {
      displayName: 'RunId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sectorCode: {
      displayName: 'SectorCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    signalId: {
      displayName: 'SignalId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    snapshotId: {
      displayName: 'SnapshotId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    stressScore: {
      displayName: 'StressScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Recompute and rank company exposure scores based on the latest propagation results.
   */
  export interface Params {
    readonly companyName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly exposureId: ActionParam.PrimitiveType<'string'>;

    readonly exposureRank: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastEvaluatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly runId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sectorCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly signalId?: ActionParam.PrimitiveType<'string'> | null;

    readonly snapshotId?: ActionParam.PrimitiveType<'string'> | null;

    readonly stressScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recompute and rank company exposure scores based on the latest propagation results.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: rankCompanyExposure.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<rankCompanyExposure.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Recompute and rank company exposure scores based on the latest propagation results.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} companyName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} exposureId
 * @param {ActionParam.PrimitiveType<"integer">} exposureRank
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastEvaluatedAt]
 * @param {ActionParam.PrimitiveType<"string">} [runId]
 * @param {ActionParam.PrimitiveType<"string">} [sectorCode]
 * @param {ActionParam.PrimitiveType<"string">} [signalId]
 * @param {ActionParam.PrimitiveType<"string">} [snapshotId]
 * @param {ActionParam.PrimitiveType<"double">} stressScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface rankCompanyExposure extends ActionDefinition<rankCompanyExposure.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rankCompanyExposure';
    description: 'Recompute and rank company exposure scores based on the latest propagation results.';
    displayName: 'Rank Company Exposure';
    modifiedEntities: {
      CompanyExposure: {
        created: true;
        modified: false;
      };
    };
    parameters: rankCompanyExposure.ParamsDefinition;
    rid: 'ri.action.rank-company-exposure';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'rank-company-exposure';

    signatures: rankCompanyExposure.Signatures;
  };
  apiName: 'rankCompanyExposure';
  type: 'action';
  unsanitizedApiName: 'rank-company-exposure';
  osdkMetadata: typeof $osdkMetadata;
}

export const rankCompanyExposure: rankCompanyExposure = {
  apiName: 'rankCompanyExposure',
  type: 'action',
  unsanitizedApiName: 'rank-company-exposure',
  osdkMetadata: $osdkMetadata,
};
