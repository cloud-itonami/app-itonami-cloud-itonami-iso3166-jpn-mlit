import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateContractEligibility {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    awardDate: {
      displayName: 'AwardDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    awardingEntity: {
      displayName: 'AwardingEntity';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contractId: {
      displayName: 'ContractId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contractValueYen: {
      displayName: 'ContractValueYen';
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
    projectName: {
      displayName: 'ProjectName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiredLicenseCategory: {
      displayName: 'RequiredLicenseCategory';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Checks whether the operator's active licenses satisfy the required license category for a public-works contract.
   */
  export interface Params {
    readonly awardDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly awardingEntity: ActionParam.PrimitiveType<'string'>;

    readonly contractId: ActionParam.PrimitiveType<'string'>;

    readonly contractValueYen?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly projectName: ActionParam.PrimitiveType<'string'>;

    readonly requiredLicenseCategory?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Checks whether the operator's active licenses satisfy the required license category for a public-works contract.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateContractEligibility.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateContractEligibility.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Checks whether the operator's active licenses satisfy the required license category for a public-works contract.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [awardDate]
 * @param {ActionParam.PrimitiveType<"string">} awardingEntity
 * @param {ActionParam.PrimitiveType<"string">} contractId
 * @param {ActionParam.PrimitiveType<"double">} [contractValueYen]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} projectName
 * @param {ActionParam.PrimitiveType<"string">} [requiredLicenseCategory]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateContractEligibility extends ActionDefinition<evaluateContractEligibility.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateContractEligibility';
    description: "Checks whether the operator's active licenses satisfy the required license category for a public-works contract.";
    displayName: 'Evaluate Contract Bidding Eligibility';
    modifiedEntities: {
      PublicWorksContract: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateContractEligibility.ParamsDefinition;
    rid: 'ri.action.evaluate-contract-eligibility';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-contract-eligibility';

    signatures: evaluateContractEligibility.Signatures;
  };
  apiName: 'evaluateContractEligibility';
  type: 'action';
  unsanitizedApiName: 'evaluate-contract-eligibility';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateContractEligibility: evaluateContractEligibility = {
  apiName: 'evaluateContractEligibility',
  type: 'action',
  unsanitizedApiName: 'evaluate-contract-eligibility',
  osdkMetadata: $osdkMetadata,
};
