import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchOutboxSignal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dispatchedAt: {
      displayName: 'DispatchedAt';
      multiplicity: false;
      nullable: true;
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
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isDelivered: {
      displayName: 'IsDelivered';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    outboxSignalId: {
      displayName: 'OutboxSignalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    payloadSizeBytes: {
      displayName: 'PayloadSizeBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    signalType: {
      displayName: 'SignalType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetCompany: {
      displayName: 'TargetCompany';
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
   * Write a target-company notification signal to the outbox for downstream delivery.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatchedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly exposureId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDelivered?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly outboxSignalId: ActionParam.PrimitiveType<'string'>;

    readonly payloadSizeBytes: ActionParam.PrimitiveType<'integer'>;

    readonly signalType: ActionParam.PrimitiveType<'string'>;

    readonly targetCompany: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Write a target-company notification signal to the outbox for downstream delivery.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchOutboxSignal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchOutboxSignal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Write a target-company notification signal to the outbox for downstream delivery.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [dispatchedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [exposureId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDelivered]
 * @param {ActionParam.PrimitiveType<"string">} outboxSignalId
 * @param {ActionParam.PrimitiveType<"integer">} payloadSizeBytes
 * @param {ActionParam.PrimitiveType<"string">} signalType
 * @param {ActionParam.PrimitiveType<"string">} targetCompany
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchOutboxSignal extends ActionDefinition<dispatchOutboxSignal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchOutboxSignal';
    description: 'Write a target-company notification signal to the outbox for downstream delivery.';
    displayName: 'Dispatch Outbox Signal';
    modifiedEntities: {
      OutboxSignal: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchOutboxSignal.ParamsDefinition;
    rid: 'ri.action.dispatch-outbox-signal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-outbox-signal';

    signatures: dispatchOutboxSignal.Signatures;
  };
  apiName: 'dispatchOutboxSignal';
  type: 'action';
  unsanitizedApiName: 'dispatch-outbox-signal';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchOutboxSignal: dispatchOutboxSignal = {
  apiName: 'dispatchOutboxSignal',
  type: 'action',
  unsanitizedApiName: 'dispatch-outbox-signal',
  osdkMetadata: $osdkMetadata,
};
