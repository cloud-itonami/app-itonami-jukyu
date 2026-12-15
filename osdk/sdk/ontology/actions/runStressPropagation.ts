import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runStressPropagation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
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
    iterationsExecuted: {
      displayName: 'IterationsExecuted';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    maxIterations: {
      displayName: 'MaxIterations';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    runId: {
      displayName: 'RunId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    status: {
      displayName: 'Status';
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
   * Initiate a bounded Pregel stress propagation run over the current supply chain graph.
   */
  export interface Params {
    readonly completedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly iterationsExecuted?: ActionParam.PrimitiveType<'integer'> | null;

    readonly maxIterations: ActionParam.PrimitiveType<'integer'>;

    readonly runId: ActionParam.PrimitiveType<'string'>;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate a bounded Pregel stress propagation run over the current supply chain graph.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runStressPropagation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runStressPropagation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate a bounded Pregel stress propagation run over the current supply chain graph.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} completedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [iterationsExecuted]
 * @param {ActionParam.PrimitiveType<"integer">} maxIterations
 * @param {ActionParam.PrimitiveType<"string">} runId
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runStressPropagation extends ActionDefinition<runStressPropagation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runStressPropagation';
    description: 'Initiate a bounded Pregel stress propagation run over the current supply chain graph.';
    displayName: 'Run Stress Propagation';
    modifiedEntities: {
      StressPropagationRun: {
        created: true;
        modified: false;
      };
    };
    parameters: runStressPropagation.ParamsDefinition;
    rid: 'ri.action.run-stress-propagation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-stress-propagation';

    signatures: runStressPropagation.Signatures;
  };
  apiName: 'runStressPropagation';
  type: 'action';
  unsanitizedApiName: 'run-stress-propagation';
  osdkMetadata: typeof $osdkMetadata;
}

export const runStressPropagation: runStressPropagation = {
  apiName: 'runStressPropagation',
  type: 'action',
  unsanitizedApiName: 'run-stress-propagation',
  osdkMetadata: $osdkMetadata,
};
