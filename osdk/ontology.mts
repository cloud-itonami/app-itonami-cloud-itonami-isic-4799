import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4799 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRetailTransaction = defineObject({
  apiName: "RetailTransaction",
  displayName: "Retail Transaction",
  pluralDisplayName: "Retail Transactions",
  description: "A logged sale or order transaction in the non-store retail channel, capturing the point of sale, product, and payment details.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    transactionCode: str(),
    saleAmount: dbl(),
    quantitySold: int(),
    paymentMethod: str(),
    transactionTimestamp: ts(),
    isRefunded: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDoorToDoorRoute = defineObject({
  apiName: "DoorToDoorRoute",
  displayName: "Door-to-Door Route",
  pluralDisplayName: "Door-to-Door Routes",
  description: "A planned or executed door-to-door selling route assigned to a representative, covering geographic segments and scheduled stops.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    routeCode: str(),
    plannedStops: int(),
    completedStops: int(),
    coverageArea: str(),
    routeTimestamp: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVendingMachineUnit = defineObject({
  apiName: "VendingMachineUnit",
  displayName: "Vending Machine Unit",
  pluralDisplayName: "Vending Machine Units",
  description: "An individual vending machine in the retail fleet, tracking location, inventory state, and operational status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    machineCode: str(),
    currentInventoryCount: int(),
    revenuePerDay: dbl(),
    installedLocation: str(),
    lastServiceTimestamp: ts(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "An inventory supply order placed with a registered vendor to replenish stock for door-to-door or vending-machine channels.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderCode: str(),
    vendorName: str(),
    totalCost: dbl(),
    itemsOrdered: int(),
    orderTimestamp: ts(),
    isFulfilled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceConcern = defineObject({
  apiName: "ComplianceConcern",
  displayName: "Compliance Concern",
  pluralDisplayName: "Compliance Concerns",
  description: "A flagged compliance issue related to non-store retail operations, including consumer-protection and local-economy concerns.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernCode: str(),
    severityLevel: int(),
    description: str(),
    flaggedTimestamp: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPartyPlanSession = defineObject({
  apiName: "PartyPlanSession",
  displayName: "Party Plan Session",
  pluralDisplayName: "Party Plan Sessions",
  description: "A home-demonstration party-plan selling session organized by a representative, tracking attendance, demonstrations, and resulting orders.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionCode: str(),
    attendeeCount: int(),
    demonstratedProducts: int(),
    conversionRate: dbl(),
    sessionTimestamp: ts(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRouteTransactions = defineLink({
  apiName: "routeTransactions",
  one: {
    object: objDoorToDoorRoute,
    metadata: {
      apiName: "routeRecord",
      displayName: "routeRecord",
      pluralDisplayName: "routeRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRetailTransaction,
    metadata: {
      apiName: "transactions",
      displayName: "transactions",
      pluralDisplayName: "transactions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMachineInventoryOrders = defineLink({
  apiName: "machineInventoryOrders",
  one: {
    object: objVendingMachineUnit,
    metadata: {
      apiName: "machineRecord",
      displayName: "machineRecord",
      pluralDisplayName: "machineRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyOrder,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionOrders = defineLink({
  apiName: "sessionOrders",
  one: {
    object: objPartyPlanSession,
    metadata: {
      apiName: "sessionRecord",
      displayName: "sessionRecord",
      pluralDisplayName: "sessionRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRetailTransaction,
    metadata: {
      apiName: "transactionsRef3",
      displayName: "transactionsRef3",
      pluralDisplayName: "transactionsRef3",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConcernFlags = defineLink({
  apiName: "concernFlags",
  one: {
    object: objRetailTransaction,
    metadata: {
      apiName: "transactionRecord",
      displayName: "transactionRecord",
      pluralDisplayName: "transactionRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceConcern,
    metadata: {
      apiName: "concerns",
      displayName: "concerns",
      pluralDisplayName: "concerns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRouteMachineAssignments = defineLink({
  apiName: "routeMachineAssignments",
  one: {
    object: objDoorToDoorRoute,
    metadata: {
      apiName: "routeRecordViaRouteMachineAssignments",
      displayName: "routeRecordViaRouteMachineAssignments",
      pluralDisplayName: "routeRecordViaRouteMachineAssignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVendingMachineUnit,
    metadata: {
      apiName: "machineUnits",
      displayName: "machineUnits",
      pluralDisplayName: "machineUnits",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogRetailTransaction = defineCreateObjectAction({
  objectType: objRetailTransaction,
  apiName: "log-retail-transaction",
  displayName: "Log Retail Transaction",
  description: "Records a new sale or order transaction in the non-store retail channel with payment and quantity details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    transactionCode: reqStr(),
    saleAmount: reqDbl(),
    quantitySold: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateDoorToDoorRoute = defineCreateObjectAction({
  objectType: objDoorToDoorRoute,
  apiName: "activate-door-to-door-route",
  displayName: "Activate Door-to-Door Route",
  description: "Activates a planned door-to-door selling route for a representative to begin scheduled stops.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    routeCode: reqStr(),
    plannedStops: reqInt(),
    completedStops: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagComplianceConcern = defineCreateObjectAction({
  objectType: objComplianceConcern,
  apiName: "flag-compliance-concern",
  displayName: "Flag Compliance Concern",
  description: "Raises a new compliance concern with severity classification for consumer-protection or local-economy review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernCode: reqStr(),
    severityLevel: reqInt(),
    description: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "place-supply-order",
  displayName: "Place Supply Order",
  description: "Creates a new inventory supply order to a registered vendor for replenishment across retail channels.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderCode: reqStr(),
    vendorName: reqStr(),
    totalCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSchedulePartyPlanSession = defineCreateObjectAction({
  objectType: objPartyPlanSession,
  apiName: "schedule-party-plan-session",
  displayName: "Schedule Party Plan Session",
  description: "Schedules a new home-demonstration party-plan selling session with attendee and product planning.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionCode: reqStr(),
    attendeeCount: reqInt(),
    demonstratedProducts: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionServiceVendingMachine = defineCreateObjectAction({
  objectType: objVendingMachineUnit,
  apiName: "service-vending-machine",
  displayName: "Service Vending Machine",
  description: "Records maintenance service on a vending machine unit, updating the last-service timestamp and operational status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    machineCode: reqStr(),
    currentInventoryCount: reqInt(),
    revenuePerDay: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
