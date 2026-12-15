export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2152" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-215-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communityelectronicsengineering" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2152" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Electronics Engineers (ISCO-08 2152)" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the ISCO-08 2152 Electronics Engineers occupation, governing cognitive design work, BOM power-budget arithmetic, approved-vendor membership, and robotics-gated physical execution through" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-electronics-engineering-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EngineeringDesignRecord": "entityId",
  "BillOfMaterialsEntry": "entityId",
  "ApprovedVendor": "entityId",
  "BoardPowerBudget": "entityId",
  "RoboticsExecutionGate": "entityId",
  "GovernanceDecision": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-design-record": {
    "objectType": "EngineeringDesignRecord",
    "primaryKey": "entityId"
  },
  "validate-bom-power-budget": {
    "objectType": "BillOfMaterialsEntry",
    "primaryKey": "entityId"
  },
  "approve-vendor-membership": {
    "objectType": "ApprovedVendor",
    "primaryKey": "entityId"
  },
  "authorize-robotics-gate": {
    "objectType": "RoboticsExecutionGate",
    "primaryKey": "entityId"
  },
  "render-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
