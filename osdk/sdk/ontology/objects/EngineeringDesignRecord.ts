import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { BillOfMaterialsEntry } from './BillOfMaterialsEntry.js';
import type { BoardPowerBudget } from './BoardPowerBudget.js';
import type { RoboticsExecutionGate } from './RoboticsExecutionGate.js';
import type { GovernanceDecision } from './GovernanceDecision.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace EngineeringDesignRecord {
  export type PropertyKeys =
    | 'circuitTopology'
    | 'createdAt'
    | 'designTimestamp'
    | 'designTitle'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isApproved'
    | 'signalAnalysisNotes'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly bomEntries: BillOfMaterialsEntry.ObjectSet;
    readonly executionGates: RoboticsExecutionGate.ObjectSet;
    readonly governanceDecisions: GovernanceDecision.ObjectSet;
    readonly governedDesigns: BoardPowerBudget.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CircuitTopology'
     */
    readonly circuitTopology: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DesignTimestamp'
     */
    readonly designTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DesignTitle'
     */
    readonly designTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsApproved'
     */
    readonly isApproved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SignalAnalysisNotes'
     */
    readonly signalAnalysisNotes: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<EngineeringDesignRecord, EngineeringDesignRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EngineeringDesignRecord.Props = keyof EngineeringDesignRecord.Props,
  > = $Osdk.Instance<EngineeringDesignRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EngineeringDesignRecord.Props = keyof EngineeringDesignRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EngineeringDesignRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EngineeringDesignRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EngineeringDesignRecord.ObjectSet;
    props: EngineeringDesignRecord.Props;
    linksType: EngineeringDesignRecord.Links;
    strictProps: EngineeringDesignRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'EngineeringDesignRecord';
    description: 'A cognitive design artifact produced by the electronics engineering advisor, capturing circuit topology, signal analysis, and design rationale for a board or subsystem.';
    displayName: 'Engineering Design Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      bomEntries: $ObjectMetadata.Link<BillOfMaterialsEntry, true>;
      executionGates: $ObjectMetadata.Link<RoboticsExecutionGate, true>;
      governanceDecisions: $ObjectMetadata.Link<GovernanceDecision, true>;
      governedDesigns: $ObjectMetadata.Link<BoardPowerBudget, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CircuitTopology'
       */
      circuitTopology: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DesignTimestamp'
       */
      designTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DesignTitle'
       */
      designTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsApproved'
       */
      isApproved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SignalAnalysisNotes'
       */
      signalAnalysisNotes: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.EngineeringDesignRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const EngineeringDesignRecord = {
  type: 'object',
  apiName: 'EngineeringDesignRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EngineeringDesignRecord',
  },
} satisfies EngineeringDesignRecord & { internalDoNotUseMetadata: { rid: string } } as EngineeringDesignRecord;
