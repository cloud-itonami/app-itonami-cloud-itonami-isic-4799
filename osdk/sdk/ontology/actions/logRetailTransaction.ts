import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logRetailTransaction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isRefunded: {
      displayName: 'IsRefunded';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    paymentMethod: {
      displayName: 'PaymentMethod';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    quantitySold: {
      displayName: 'QuantitySold';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    saleAmount: {
      displayName: 'SaleAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    transactionCode: {
      displayName: 'TransactionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    transactionTimestamp: {
      displayName: 'TransactionTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Records a new sale or order transaction in the non-store retail channel with payment and quantity details.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRefunded?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly paymentMethod?: ActionParam.PrimitiveType<'string'> | null;

    readonly quantitySold: ActionParam.PrimitiveType<'integer'>;

    readonly saleAmount: ActionParam.PrimitiveType<'double'>;

    readonly transactionCode: ActionParam.PrimitiveType<'string'>;

    readonly transactionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new sale or order transaction in the non-store retail channel with payment and quantity details.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logRetailTransaction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logRetailTransaction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new sale or order transaction in the non-store retail channel with payment and quantity details.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRefunded]
 * @param {ActionParam.PrimitiveType<"string">} [paymentMethod]
 * @param {ActionParam.PrimitiveType<"integer">} quantitySold
 * @param {ActionParam.PrimitiveType<"double">} saleAmount
 * @param {ActionParam.PrimitiveType<"string">} transactionCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [transactionTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logRetailTransaction extends ActionDefinition<logRetailTransaction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logRetailTransaction';
    description: 'Records a new sale or order transaction in the non-store retail channel with payment and quantity details.';
    displayName: 'Log Retail Transaction';
    modifiedEntities: {
      RetailTransaction: {
        created: true;
        modified: false;
      };
    };
    parameters: logRetailTransaction.ParamsDefinition;
    rid: 'ri.action.log-retail-transaction';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-retail-transaction';

    signatures: logRetailTransaction.Signatures;
  };
  apiName: 'logRetailTransaction';
  type: 'action';
  unsanitizedApiName: 'log-retail-transaction';
  osdkMetadata: typeof $osdkMetadata;
}

export const logRetailTransaction: logRetailTransaction = {
  apiName: 'logRetailTransaction',
  type: 'action',
  unsanitizedApiName: 'log-retail-transaction',
  osdkMetadata: $osdkMetadata,
};
