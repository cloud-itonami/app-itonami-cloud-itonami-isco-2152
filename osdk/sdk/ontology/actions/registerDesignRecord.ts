import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerDesignRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    circuitTopology: {
      displayName: 'CircuitTopology';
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
    designTimestamp: {
      displayName: 'DesignTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    designTitle: {
      displayName: 'DesignTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    signalAnalysisNotes: {
      displayName: 'SignalAnalysisNotes';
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
   * Create a new engineering design record from the advisor's cognitive output, initiating the langgraph intake node.
   */
  export interface Params {
    readonly circuitTopology: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly designTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly designTitle: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly signalAnalysisNotes: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new engineering design record from the advisor's cognitive output, initiating the langgraph intake node.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerDesignRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerDesignRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new engineering design record from the advisor's cognitive output, initiating the langgraph intake node.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} circuitTopology
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [designTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} designTitle
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} signalAnalysisNotes
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerDesignRecord extends ActionDefinition<registerDesignRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerDesignRecord';
    description: "Create a new engineering design record from the advisor's cognitive output, initiating the langgraph intake node.";
    displayName: 'Register Design Record';
    modifiedEntities: {
      EngineeringDesignRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerDesignRecord.ParamsDefinition;
    rid: 'ri.action.register-design-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-design-record';

    signatures: registerDesignRecord.Signatures;
  };
  apiName: 'registerDesignRecord';
  type: 'action';
  unsanitizedApiName: 'register-design-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerDesignRecord: registerDesignRecord = {
  apiName: 'registerDesignRecord',
  type: 'action',
  unsanitizedApiName: 'register-design-record',
  osdkMetadata: $osdkMetadata,
};
