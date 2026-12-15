export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4799" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-479-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.nonstoreretailoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4799" as const;
export const ONTOLOGY_DISPLAY_NAME = "Non-Store Retail Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 4799 non-store retail operations covering door-to-door selling, vending-machine fleet management, and party-plan home-demonstration sales with supply coordination and complianc" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/non-store-retail-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RetailTransaction": "entityId",
  "DoorToDoorRoute": "entityId",
  "VendingMachineUnit": "entityId",
  "SupplyOrder": "entityId",
  "ComplianceConcern": "entityId",
  "PartyPlanSession": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-retail-transaction": {
    "objectType": "RetailTransaction",
    "primaryKey": "entityId"
  },
  "activate-door-to-door-route": {
    "objectType": "DoorToDoorRoute",
    "primaryKey": "entityId"
  },
  "flag-compliance-concern": {
    "objectType": "ComplianceConcern",
    "primaryKey": "entityId"
  },
  "place-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "schedule-party-plan-session": {
    "objectType": "PartyPlanSession",
    "primaryKey": "entityId"
  },
  "service-vending-machine": {
    "objectType": "VendingMachineUnit",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
