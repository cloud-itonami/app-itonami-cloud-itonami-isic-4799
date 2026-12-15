import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateDoorToDoorRoute {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedStops: {
      displayName: 'CompletedStops';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    coverageArea: {
      displayName: 'CoverageArea';
      multiplicity: false;
      nullable: true;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    plannedStops: {
      displayName: 'PlannedStops';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    routeCode: {
      displayName: 'RouteCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    routeTimestamp: {
      displayName: 'RouteTimestamp';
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
   * Activates a planned door-to-door selling route for a representative to begin scheduled stops.
   */
  export interface Params {
    readonly completedStops: ActionParam.PrimitiveType<'integer'>;

    readonly coverageArea?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly plannedStops: ActionParam.PrimitiveType<'integer'>;

    readonly routeCode: ActionParam.PrimitiveType<'string'>;

    readonly routeTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activates a planned door-to-door selling route for a representative to begin scheduled stops.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateDoorToDoorRoute.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateDoorToDoorRoute.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activates a planned door-to-door selling route for a representative to begin scheduled stops.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} completedStops
 * @param {ActionParam.PrimitiveType<"string">} [coverageArea]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"integer">} plannedStops
 * @param {ActionParam.PrimitiveType<"string">} routeCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [routeTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateDoorToDoorRoute extends ActionDefinition<activateDoorToDoorRoute.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateDoorToDoorRoute';
    description: 'Activates a planned door-to-door selling route for a representative to begin scheduled stops.';
    displayName: 'Activate Door-to-Door Route';
    modifiedEntities: {
      DoorToDoorRoute: {
        created: true;
        modified: false;
      };
    };
    parameters: activateDoorToDoorRoute.ParamsDefinition;
    rid: 'ri.action.activate-door-to-door-route';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-door-to-door-route';

    signatures: activateDoorToDoorRoute.Signatures;
  };
  apiName: 'activateDoorToDoorRoute';
  type: 'action';
  unsanitizedApiName: 'activate-door-to-door-route';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateDoorToDoorRoute: activateDoorToDoorRoute = {
  apiName: 'activateDoorToDoorRoute',
  type: 'action',
  unsanitizedApiName: 'activate-door-to-door-route',
  osdkMetadata: $osdkMetadata,
};
