import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateBomPowerBudget {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    componentName: {
      displayName: 'ComponentName';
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
    entryTimestamp: {
      displayName: 'EntryTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    powerDrawMilliWatts: {
      displayName: 'PowerDrawMilliWatts';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    quantity: {
      displayName: 'Quantity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    vendorId: {
      displayName: 'VendorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Run the power-budget arithmetic invariant: sum all BOM entries' power draws against the board's registered budget ceiling.
   */
  export interface Params {
    readonly componentName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entryTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly powerDrawMilliWatts: ActionParam.PrimitiveType<'double'>;

    readonly quantity: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vendorId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run the power-budget arithmetic invariant: sum all BOM entries' power draws against the board's registered budget ceiling.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateBomPowerBudget.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateBomPowerBudget.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run the power-budget arithmetic invariant: sum all BOM entries' power draws against the board's registered budget ceiling.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} componentName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [entryTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} powerDrawMilliWatts
 * @param {ActionParam.PrimitiveType<"integer">} quantity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [vendorId]
 */
export interface validateBomPowerBudget extends ActionDefinition<validateBomPowerBudget.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateBomPowerBudget';
    description: "Run the power-budget arithmetic invariant: sum all BOM entries' power draws against the board's registered budget ceiling.";
    displayName: 'Validate BOM Power Budget';
    modifiedEntities: {
      BillOfMaterialsEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: validateBomPowerBudget.ParamsDefinition;
    rid: 'ri.action.validate-bom-power-budget';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-bom-power-budget';

    signatures: validateBomPowerBudget.Signatures;
  };
  apiName: 'validateBomPowerBudget';
  type: 'action';
  unsanitizedApiName: 'validate-bom-power-budget';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateBomPowerBudget: validateBomPowerBudget = {
  apiName: 'validateBomPowerBudget',
  type: 'action',
  unsanitizedApiName: 'validate-bom-power-budget',
  osdkMetadata: $osdkMetadata,
};
