import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitLicenseApplication {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    applicantLegalName: {
      displayName: 'ApplicantLegalName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    applicationNumber: {
      displayName: 'ApplicationNumber';
      multiplicity: false;
      nullable: false;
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
    licenseCategory: {
      displayName: 'LicenseCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    prefectureCode: {
      displayName: 'PrefectureCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    submissionDate: {
      displayName: 'SubmissionDate';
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
   * Transitions a draft construction-business license application to submitted status and records the submission timestamp.
   */
  export interface Params {
    readonly applicantLegalName: ActionParam.PrimitiveType<'string'>;

    readonly applicationNumber: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly licenseCategory: ActionParam.PrimitiveType<'string'>;

    readonly prefectureCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly submissionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions a draft construction-business license application to submitted status and records the submission timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitLicenseApplication.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitLicenseApplication.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions a draft construction-business license application to submitted status and records the submission timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} applicantLegalName
 * @param {ActionParam.PrimitiveType<"string">} applicationNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} licenseCategory
 * @param {ActionParam.PrimitiveType<"string">} [prefectureCode]
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [submissionDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitLicenseApplication extends ActionDefinition<submitLicenseApplication.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitLicenseApplication';
    description: 'Transitions a draft construction-business license application to submitted status and records the submission timestamp.';
    displayName: 'Submit License Application';
    modifiedEntities: {
      ConstructionLicenseApplication: {
        created: true;
        modified: false;
      };
    };
    parameters: submitLicenseApplication.ParamsDefinition;
    rid: 'ri.action.submit-license-application';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-license-application';

    signatures: submitLicenseApplication.Signatures;
  };
  apiName: 'submitLicenseApplication';
  type: 'action';
  unsanitizedApiName: 'submit-license-application';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitLicenseApplication: submitLicenseApplication = {
  apiName: 'submitLicenseApplication',
  type: 'action',
  unsanitizedApiName: 'submit-license-application',
  osdkMetadata: $osdkMetadata,
};
