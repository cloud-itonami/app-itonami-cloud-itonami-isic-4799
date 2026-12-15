import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace serviceVendingMachine {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentInventoryCount: {
      displayName: 'CurrentInventoryCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    installedLocation: {
      displayName: 'InstalledLocation';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastServiceTimestamp: {
      displayName: 'LastServiceTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    machineCode: {
      displayName: 'MachineCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    revenuePerDay: {
      displayName: 'RevenuePerDay';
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
   * Records maintenance service on a vending machine unit, updating the last-service timestamp and operational status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentInventoryCount: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly installedLocation?: ActionParam.PrimitiveType<'string'> | null;

    readonly isOperational?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastServiceTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly machineCode: ActionParam.PrimitiveType<'string'>;

    readonly revenuePerDay: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records maintenance service on a vending machine unit, updating the last-service timestamp and operational status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: serviceVendingMachine.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<serviceVendingMachine.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records maintenance service on a vending machine unit, updating the last-service timestamp and operational status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} currentInventoryCount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [installedLocation]
 * @param {ActionParam.PrimitiveType<"boolean">} [isOperational]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastServiceTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} machineCode
 * @param {ActionParam.PrimitiveType<"double">} revenuePerDay
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface serviceVendingMachine extends ActionDefinition<serviceVendingMachine.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'serviceVendingMachine';
    description: 'Records maintenance service on a vending machine unit, updating the last-service timestamp and operational status.';
    displayName: 'Service Vending Machine';
    modifiedEntities: {
      VendingMachineUnit: {
        created: true;
        modified: false;
      };
    };
    parameters: serviceVendingMachine.ParamsDefinition;
    rid: 'ri.action.service-vending-machine';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'service-vending-machine';

    signatures: serviceVendingMachine.Signatures;
  };
  apiName: 'serviceVendingMachine';
  type: 'action';
  unsanitizedApiName: 'service-vending-machine';
  osdkMetadata: typeof $osdkMetadata;
}

export const serviceVendingMachine: serviceVendingMachine = {
  apiName: 'serviceVendingMachine',
  type: 'action',
  unsanitizedApiName: 'service-vending-machine',
  osdkMetadata: $osdkMetadata,
};
