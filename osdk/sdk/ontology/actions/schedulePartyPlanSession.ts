import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace schedulePartyPlanSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attendeeCount: {
      displayName: 'AttendeeCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    conversionRate: {
      displayName: 'ConversionRate';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    demonstratedProducts: {
      displayName: 'DemonstratedProducts';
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
    isCompleted: {
      displayName: 'IsCompleted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sessionCode: {
      displayName: 'SessionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sessionTimestamp: {
      displayName: 'SessionTimestamp';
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
   * Schedules a new home-demonstration party-plan selling session with attendee and product planning.
   */
  export interface Params {
    readonly attendeeCount: ActionParam.PrimitiveType<'integer'>;

    readonly conversionRate?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly demonstratedProducts: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompleted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sessionCode: ActionParam.PrimitiveType<'string'>;

    readonly sessionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Schedules a new home-demonstration party-plan selling session with attendee and product planning.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: schedulePartyPlanSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<schedulePartyPlanSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Schedules a new home-demonstration party-plan selling session with attendee and product planning.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} attendeeCount
 * @param {ActionParam.PrimitiveType<"double">} [conversionRate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} demonstratedProducts
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompleted]
 * @param {ActionParam.PrimitiveType<"string">} sessionCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [sessionTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface schedulePartyPlanSession extends ActionDefinition<schedulePartyPlanSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'schedulePartyPlanSession';
    description: 'Schedules a new home-demonstration party-plan selling session with attendee and product planning.';
    displayName: 'Schedule Party Plan Session';
    modifiedEntities: {
      PartyPlanSession: {
        created: true;
        modified: false;
      };
    };
    parameters: schedulePartyPlanSession.ParamsDefinition;
    rid: 'ri.action.schedule-party-plan-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-party-plan-session';

    signatures: schedulePartyPlanSession.Signatures;
  };
  apiName: 'schedulePartyPlanSession';
  type: 'action';
  unsanitizedApiName: 'schedule-party-plan-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const schedulePartyPlanSession: schedulePartyPlanSession = {
  apiName: 'schedulePartyPlanSession',
  type: 'action',
  unsanitizedApiName: 'schedule-party-plan-session',
  osdkMetadata: $osdkMetadata,
};
