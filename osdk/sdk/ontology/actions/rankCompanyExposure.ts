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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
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
    exposureScore: {
      displayName: 'ExposureScore';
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
    isCritical: {
      displayName: 'IsCritical';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastRankedAt: {
      displayName: 'LastRankedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
   * Compute and persist the ranked exposure profile for companies from propagation results.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly companyName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly exposureRank: ActionParam.PrimitiveType<'integer'>;

    readonly exposureScore: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCritical?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastRankedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Compute and persist the ranked exposure profile for companies from propagation results.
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
 * Compute and persist the ranked exposure profile for companies from propagation results.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} companyName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} exposureRank
 * @param {ActionParam.PrimitiveType<"double">} exposureScore
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCritical]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRankedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface rankCompanyExposure extends ActionDefinition<rankCompanyExposure.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rankCompanyExposure';
    description: 'Compute and persist the ranked exposure profile for companies from propagation results.';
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
