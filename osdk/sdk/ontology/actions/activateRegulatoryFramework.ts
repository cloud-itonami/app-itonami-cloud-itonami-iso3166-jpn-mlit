import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateRegulatoryFramework {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    enactmentDate: {
      displayName: 'EnactmentDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    enforcingAuthority: {
      displayName: 'EnforcingAuthority';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    frameworkCode: {
      displayName: 'FrameworkCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    frameworkNameEn: {
      displayName: 'FrameworkNameEn';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    frameworkNameJa: {
      displayName: 'FrameworkNameJa';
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
    lastAmendmentDate: {
      displayName: 'LastAmendmentDate';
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
   * Marks a regulatory framework as active and updates the enforcement authority metadata.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enactmentDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly enforcingAuthority?: ActionParam.PrimitiveType<'string'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly frameworkCode: ActionParam.PrimitiveType<'string'>;

    readonly frameworkNameEn: ActionParam.PrimitiveType<'string'>;

    readonly frameworkNameJa: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastAmendmentDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a regulatory framework as active and updates the enforcement authority metadata.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateRegulatoryFramework.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateRegulatoryFramework.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a regulatory framework as active and updates the enforcement authority metadata.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [enactmentDate]
 * @param {ActionParam.PrimitiveType<"string">} [enforcingAuthority]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} frameworkCode
 * @param {ActionParam.PrimitiveType<"string">} frameworkNameEn
 * @param {ActionParam.PrimitiveType<"string">} frameworkNameJa
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAmendmentDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateRegulatoryFramework extends ActionDefinition<activateRegulatoryFramework.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateRegulatoryFramework';
    description: 'Marks a regulatory framework as active and updates the enforcement authority metadata.';
    displayName: 'Activate Regulatory Framework';
    modifiedEntities: {
      RegulatoryFramework: {
        created: true;
        modified: false;
      };
    };
    parameters: activateRegulatoryFramework.ParamsDefinition;
    rid: 'ri.action.activate-regulatory-framework';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-regulatory-framework';

    signatures: activateRegulatoryFramework.Signatures;
  };
  apiName: 'activateRegulatoryFramework';
  type: 'action';
  unsanitizedApiName: 'activate-regulatory-framework';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateRegulatoryFramework: activateRegulatoryFramework = {
  apiName: 'activateRegulatoryFramework',
  type: 'action',
  unsanitizedApiName: 'activate-regulatory-framework',
  osdkMetadata: $osdkMetadata,
};
