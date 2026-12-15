export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-jpn-mlit" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mlitconstructionlicensingcompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166JpnMlit" as const;
export const ONTOLOGY_DISPLAY_NAME = "MLIT Construction-Business Licensing Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for navigating construction-business licensing (建設業許可) under the Construction Business Act and building-code (建築基準法) compliance for public-works infrastructure contracts under MLIT governance" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mlit-construction-licensing-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ConstructionLicenseApplication": "entityId",
  "PublicWorksContract": "entityId",
  "BuildingCodeComplianceRecord": "entityId",
  "ComplianceGovernorAssessment": "entityId",
  "RegulatoryFramework": "entityId",
  "OperatorEntity": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-license-application": {
    "objectType": "ConstructionLicenseApplication",
    "primaryKey": "entityId"
  },
  "evaluate-contract-eligibility": {
    "objectType": "PublicWorksContract",
    "primaryKey": "entityId"
  },
  "record-building-inspection": {
    "objectType": "BuildingCodeComplianceRecord",
    "primaryKey": "entityId"
  },
  "issue-governor-assessment": {
    "objectType": "ComplianceGovernorAssessment",
    "primaryKey": "entityId"
  },
  "activate-regulatory-framework": {
    "objectType": "RegulatoryFramework",
    "primaryKey": "entityId"
  },
  "register-operator-entity": {
    "objectType": "OperatorEntity",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
