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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-jpn-mlit under ADR-2608130100 and ADR-0093.",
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

export const objConstructionLicenseApplication = defineObject({
  apiName: "ConstructionLicenseApplication",
  displayName: "Construction Business License Application",
  pluralDisplayName: "Construction Business License Applications",
  description: "Represents a formal application for construction-business licensing (建設業許可) filed with a prefectural MLIT office under the Construction Business Act.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    applicationNumber: str(),
    applicantLegalName: str(),
    licenseCategory: str(),
    prefectureCode: str(),
    submissionDate: ts(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicWorksContract = defineObject({
  apiName: "PublicWorksContract",
  displayName: "Public Works Infrastructure Contract",
  pluralDisplayName: "Public Works Infrastructure Contracts",
  description: "A government-awarded public-works infrastructure contract that requires verified construction-business licensing for the bidding operator.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractId: str(),
    awardingEntity: str(),
    projectName: str(),
    contractValueYen: dbl(),
    awardDate: ts(),
    requiredLicenseCategory: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBuildingCodeComplianceRecord = defineObject({
  apiName: "BuildingCodeComplianceRecord",
  displayName: "Building Code Compliance Record",
  pluralDisplayName: "Building Code Compliance Records",
  description: "A compliance record verifying that a delivered structure meets building-code (建築基準法) requirements under MLIT oversight.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    buildingId: str(),
    inspectionType: str(),
    inspectionDate: ts(),
    complianceStatus: str(),
    violationCount: int(),
    certifyingAuthority: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernorAssessment = defineObject({
  apiName: "ComplianceGovernorAssessment",
  displayName: "Construction Licensing Compliance Governor Assessment",
  pluralDisplayName: "Construction Licensing Compliance Governor Assessments",
  description: "An independent assessment produced by the Construction-Licensing Compliance Governor to evaluate an operator's licensing readiness and regulatory posture.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentId: str(),
    operatorLegalName: str(),
    riskScore: dbl(),
    assessmentDate: ts(),
    findingsCount: int(),
    recommendationLevel: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryFramework = defineObject({
  apiName: "RegulatoryFramework",
  displayName: "Regulatory Framework Document",
  pluralDisplayName: "Regulatory Framework Documents",
  description: "A structured representation of a regulatory instrument such as the Construction Business Act (建設業法) or Building Standard Law (建築基準法) with its provisions and enforcement rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    frameworkCode: str(),
    frameworkNameJa: str(),
    frameworkNameEn: str(),
    enactmentDate: ts(),
    lastAmendmentDate: ts(),
    enforcingAuthority: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorEntity = defineObject({
  apiName: "OperatorEntity",
  displayName: "Construction Operator Entity",
  pluralDisplayName: "Construction Operator Entitys",
  description: "An incorporated operator entity registered for construction-business licensing and public-works bidding under MLIT jurisdiction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    corporateNumber: str(),
    prefectureCode: str(),
    incorporationDate: ts(),
    constructionLicenseCount: int(),
    isPublicWorksEligible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatorHoldsLicenseApplication = defineLink({
  apiName: "operatorHoldsLicenseApplication",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "licenseApplications",
      displayName: "licenseApplications",
      pluralDisplayName: "licenseApplications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConstructionLicenseApplication,
    metadata: {
      apiName: "holdingOperator",
      displayName: "holdingOperator",
      pluralDisplayName: "holdingOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLicenseApplicationSupportsContract = defineLink({
  apiName: "licenseApplicationSupportsContract",
  one: {
    object: objConstructionLicenseApplication,
    metadata: {
      apiName: "supportedContracts",
      displayName: "supportedContracts",
      pluralDisplayName: "supportedContracts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicWorksContract,
    metadata: {
      apiName: "supportingApplication",
      displayName: "supportingApplication",
      pluralDisplayName: "supportingApplication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContractRequiresBuildingCodeCheck = defineLink({
  apiName: "contractRequiresBuildingCodeCheck",
  one: {
    object: objPublicWorksContract,
    metadata: {
      apiName: "complianceRecords",
      displayName: "complianceRecords",
      pluralDisplayName: "complianceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBuildingCodeComplianceRecord,
    metadata: {
      apiName: "requiringContract",
      displayName: "requiringContract",
      pluralDisplayName: "requiringContract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorAssessesOperator = defineLink({
  apiName: "governorAssessesOperator",
  one: {
    object: objComplianceGovernorAssessment,
    metadata: {
      apiName: "assessedOperators",
      displayName: "assessedOperators",
      pluralDisplayName: "assessedOperators",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorEntity,
    metadata: {
      apiName: "assessingGovernor",
      displayName: "assessingGovernor",
      pluralDisplayName: "assessingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegulationGovernsLicenseApplication = defineLink({
  apiName: "regulationGovernsLicenseApplication",
  one: {
    object: objRegulatoryFramework,
    metadata: {
      apiName: "governedApplications",
      displayName: "governedApplications",
      pluralDisplayName: "governedApplications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConstructionLicenseApplication,
    metadata: {
      apiName: "governingRegulation",
      displayName: "governingRegulation",
      pluralDisplayName: "governingRegulation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitLicenseApplication = defineCreateObjectAction({
  objectType: objConstructionLicenseApplication,
  apiName: "submit-license-application",
  displayName: "Submit License Application",
  description: "Transitions a draft construction-business license application to submitted status and records the submission timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    applicationNumber: reqStr(),
    applicantLegalName: reqStr(),
    licenseCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateContractEligibility = defineCreateObjectAction({
  objectType: objPublicWorksContract,
  apiName: "evaluate-contract-eligibility",
  displayName: "Evaluate Contract Bidding Eligibility",
  description: "Checks whether the operator's active licenses satisfy the required license category for a public-works contract.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contractId: reqStr(),
    awardingEntity: reqStr(),
    projectName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordBuildingInspection = defineCreateObjectAction({
  objectType: objBuildingCodeComplianceRecord,
  apiName: "record-building-inspection",
  displayName: "Record Building Code Inspection",
  description: "Creates or updates a building-code compliance record with inspection results and violation counts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    buildingId: reqStr(),
    inspectionType: reqStr(),
    inspectionDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueGovernorAssessment = defineCreateObjectAction({
  objectType: objComplianceGovernorAssessment,
  apiName: "issue-governor-assessment",
  displayName: "Issue Compliance Governor Assessment",
  description: "Generates a new independent compliance assessment for an operator with risk scoring and recommendations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentId: reqStr(),
    operatorLegalName: reqStr(),
    riskScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateRegulatoryFramework = defineCreateObjectAction({
  objectType: objRegulatoryFramework,
  apiName: "activate-regulatory-framework",
  displayName: "Activate Regulatory Framework",
  description: "Marks a regulatory framework as active and updates the enforcement authority metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    frameworkCode: reqStr(),
    frameworkNameJa: reqStr(),
    frameworkNameEn: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterOperatorEntity = defineCreateObjectAction({
  objectType: objOperatorEntity,
  apiName: "register-operator-entity",
  displayName: "Register Operator Entity",
  description: "Registers a new construction operator entity with corporate details and eligibility flags.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    corporateNumber: reqStr(),
    prefectureCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
