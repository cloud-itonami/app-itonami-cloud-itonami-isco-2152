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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2152 under ADR-2608130100 and ADR-0093.",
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

export const objEngineeringDesignRecord = defineObject({
  apiName: "EngineeringDesignRecord",
  displayName: "Engineering Design Record",
  pluralDisplayName: "Engineering Design Records",
  description: "A cognitive design artifact produced by the electronics engineering advisor, capturing circuit topology, signal analysis, and design rationale for a board or subsystem.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    designTitle: str(),
    circuitTopology: str(),
    signalAnalysisNotes: str(),
    designTimestamp: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBillOfMaterialsEntry = defineObject({
  apiName: "BillOfMaterialsEntry",
  displayName: "BOM Entry",
  pluralDisplayName: "BOM Entrys",
  description: "A single component line item within a Bill of Materials, carrying power-draw data and vendor linkage for arithmetic governance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    componentName: str(),
    powerDrawMilliWatts: dbl(),
    quantity: int(),
    vendorId: str(),
    entryTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objApprovedVendor = defineObject({
  apiName: "ApprovedVendor",
  displayName: "Approved Vendor",
  pluralDisplayName: "Approved Vendors",
  description: "A vendor registered on the approved-vendor membership list; only vendors in this set may supply components for a governed BOM.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vendorName: str(),
    regionCode: str(),
    isMembershipActive: bool(),
    membershipSince: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBoardPowerBudget = defineObject({
  apiName: "BoardPowerBudget",
  displayName: "Board Power Budget",
  pluralDisplayName: "Board Power Budgets",
  description: "The registered power budget for a target board or subsystem, serving as the hard arithmetic ceiling for BOM validation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    boardIdentifier: str(),
    budgetMilliWatts: dbl(),
    headroomPercent: dbl(),
    budgetTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRoboticsExecutionGate = defineObject({
  apiName: "RoboticsExecutionGate",
  displayName: "Robotics Execution Gate",
  pluralDisplayName: "Robotics Execution Gates",
  description: "A gate record that tracks whether physical execution of a design has been authorized, since physical work remains robotics-gated and outside the actor's cognitive scope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateStatus: str(),
    roboticsProfileId: str(),
    humanApprovalRequired: bool(),
    gateTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "The output of the governor node in the langgraph StateGraph, recording a commit or hold decision with rationale.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    rationale: str(),
    invariantsChecked: int(),
    decisionTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDesignContainsBomEntries = defineLink({
  apiName: "designContainsBomEntries",
  one: {
    object: objEngineeringDesignRecord,
    metadata: {
      apiName: "bomEntries",
      displayName: "bomEntries",
      pluralDisplayName: "bomEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBillOfMaterialsEntry,
    metadata: {
      apiName: "parentDesign",
      displayName: "parentDesign",
      pluralDisplayName: "parentDesign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBomEntrySourcesVendor = defineLink({
  apiName: "bomEntrySourcesVendor",
  one: {
    object: objBillOfMaterialsEntry,
    metadata: {
      apiName: "suppliedEntries",
      displayName: "suppliedEntries",
      pluralDisplayName: "suppliedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objApprovedVendor,
    metadata: {
      apiName: "sourceVendor",
      displayName: "sourceVendor",
      pluralDisplayName: "sourceVendor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDesignGovernedByBudget = defineLink({
  apiName: "designGovernedByBudget",
  one: {
    object: objEngineeringDesignRecord,
    metadata: {
      apiName: "governedDesigns",
      displayName: "governedDesigns",
      pluralDisplayName: "governedDesigns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBoardPowerBudget,
    metadata: {
      apiName: "governingBudget",
      displayName: "governingBudget",
      pluralDisplayName: "governingBudget",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDesignRequiresExecutionGate = defineLink({
  apiName: "designRequiresExecutionGate",
  one: {
    object: objEngineeringDesignRecord,
    metadata: {
      apiName: "executionGates",
      displayName: "executionGates",
      pluralDisplayName: "executionGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRoboticsExecutionGate,
    metadata: {
      apiName: "gatedDesign",
      displayName: "gatedDesign",
      pluralDisplayName: "gatedDesign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDesignProducesGovernanceDecision = defineLink({
  apiName: "designProducesGovernanceDecision",
  one: {
    object: objEngineeringDesignRecord,
    metadata: {
      apiName: "governanceDecisions",
      displayName: "governanceDecisions",
      pluralDisplayName: "governanceDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "producingDesign",
      displayName: "producingDesign",
      pluralDisplayName: "producingDesign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterDesignRecord = defineCreateObjectAction({
  objectType: objEngineeringDesignRecord,
  apiName: "register-design-record",
  displayName: "Register Design Record",
  description: "Create a new engineering design record from the advisor's cognitive output, initiating the langgraph intake node.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    designTitle: reqStr(),
    circuitTopology: reqStr(),
    signalAnalysisNotes: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateBomPowerBudget = defineCreateObjectAction({
  objectType: objBillOfMaterialsEntry,
  apiName: "validate-bom-power-budget",
  displayName: "Validate BOM Power Budget",
  description: "Run the power-budget arithmetic invariant: sum all BOM entries' power draws against the board's registered budget ceiling.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    componentName: reqStr(),
    powerDrawMilliWatts: reqDbl(),
    quantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveVendorMembership = defineCreateObjectAction({
  objectType: objApprovedVendor,
  apiName: "approve-vendor-membership",
  displayName: "Approve Vendor Membership",
  description: "Add or reactivate a vendor on the approved-vendor membership list, enforcing set-membership invariants.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vendorName: reqStr(),
    regionCode: reqStr(),
    isMembershipActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAuthorizeRoboticsGate = defineCreateObjectAction({
  objectType: objRoboticsExecutionGate,
  apiName: "authorize-robotics-gate",
  displayName: "Authorize Robotics Gate",
  description: "Transition a robotics execution gate to authorized status after human-approval interrupt resolves.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateStatus: reqStr(),
    roboticsProfileId: reqStr(),
    humanApprovalRequired: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "render-governance-decision",
  displayName: "Render Governance Decision",
  description: "Emit a commit or hold decision from the governor node, recording which invariants were checked and the rationale.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    rationale: reqStr(),
    invariantsChecked: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
