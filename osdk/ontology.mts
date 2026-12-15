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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-ken under ADR-2608130100 and ADR-0093.",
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

export const objComplianceRegulation = defineObject({
  apiName: "ComplianceRegulation",
  displayName: "Compliance Regulation",
  pluralDisplayName: "Compliance Regulations",
  description: "A statutory or regulatory instrument governing market-entry or procurement activity in Kenya.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    regulationCode: str(),
    title: str(),
    effectiveDate: ts(),
    amendmentCount: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryApplication = defineObject({
  apiName: "MarketEntryApplication",
  displayName: "Market-Entry Application",
  pluralDisplayName: "Market-Entry Applications",
  description: "An application submitted by a supplier seeking entry into Kenya's public procurement market.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    applicationId: str(),
    supplierName: str(),
    submittedAt: ts(),
    status: str(),
    complianceScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCultureCatalogEntry = defineObject({
  apiName: "CultureCatalogEntry",
  displayName: "Culture Catalog Entry",
  pluralDisplayName: "Culture Catalog Entrys",
  description: "A single catalogued item of national regional culture for Kenya (dish, craft, festival, heritage site, etc.).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    catalogKey: str(),
    category: str(),
    summary: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteProvision = defineObject({
  apiName: "StatuteProvision",
  displayName: "Statute Provision",
  pluralDisplayName: "Statute Provisions",
  description: "An individual provision within Kenyan statute relevant to market-entry or procurement compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    provisionId: str(),
    chapter: str(),
    section: str(),
    isMandatory: bool(),
    penaltyAmount: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernancePhase = defineObject({
  apiName: "GovernancePhase",
  displayName: "Governance Phase",
  pluralDisplayName: "Governance Phases",
  description: "A defined phase in the market-entry compliance governance lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    sequenceOrder: int(),
    startedAt: ts(),
    isTerminal: bool(),
    durationDays: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerRecord = defineObject({
  apiName: "AuditLedgerRecord",
  displayName: "Audit Ledger Record",
  pluralDisplayName: "Audit Ledger Records",
  description: "An immutable audit trail entry recording a governance or compliance event.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ledgerId: str(),
    eventTimestamp: ts(),
    actorId: str(),
    eventHash: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRegulationGovernsApplication = defineLink({
  apiName: "regulationGovernsApplication",
  one: {
    object: objComplianceRegulation,
    metadata: {
      apiName: "governedApplications",
      displayName: "governedApplications",
      pluralDisplayName: "governedApplications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryApplication,
    metadata: {
      apiName: "governingRegulation",
      displayName: "governingRegulation",
      pluralDisplayName: "governingRegulation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkApplicationTraversesPhase = defineLink({
  apiName: "applicationTraversesPhase",
  one: {
    object: objMarketEntryApplication,
    metadata: {
      apiName: "currentPhase",
      displayName: "currentPhase",
      pluralDisplayName: "currentPhase",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernancePhase,
    metadata: {
      apiName: "applicationsInPhase",
      displayName: "applicationsInPhase",
      pluralDisplayName: "applicationsInPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStatuteProvisionEnforcesRegulation = defineLink({
  apiName: "statuteProvisionEnforcesRegulation",
  one: {
    object: objStatuteProvision,
    metadata: {
      apiName: "enforcingProvisions",
      displayName: "enforcingProvisions",
      pluralDisplayName: "enforcingProvisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceRegulation,
    metadata: {
      apiName: "enforcedRegulation",
      displayName: "enforcedRegulation",
      pluralDisplayName: "enforcedRegulation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditRecordCapturesApplication = defineLink({
  apiName: "auditRecordCapturesApplication",
  one: {
    object: objAuditLedgerRecord,
    metadata: {
      apiName: "capturedApplications",
      displayName: "capturedApplications",
      pluralDisplayName: "capturedApplications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryApplication,
    metadata: {
      apiName: "auditTrail",
      displayName: "auditTrail",
      pluralDisplayName: "auditTrail",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCatalogEntryReferencesStatute = defineLink({
  apiName: "catalogEntryReferencesStatute",
  one: {
    object: objCultureCatalogEntry,
    metadata: {
      apiName: "referencedProvisions",
      displayName: "referencedProvisions",
      pluralDisplayName: "referencedProvisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteProvision,
    metadata: {
      apiName: "referencingCatalogEntries",
      displayName: "referencingCatalogEntries",
      pluralDisplayName: "referencingCatalogEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitMarketEntryApplication = defineCreateObjectAction({
  objectType: objMarketEntryApplication,
  apiName: "submit-market-entry-application",
  displayName: "Submit Market-Entry Application",
  description: "Creates a new market-entry application and initiates the governance phase sequence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    applicationId: reqStr(),
    supplierName: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceGovernancePhase = defineCreateObjectAction({
  objectType: objGovernancePhase,
  apiName: "advance-governance-phase",
  displayName: "Advance Governance Phase",
  description: "Transitions an application to the next governance phase and records the transition in the audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    sequenceOrder: reqInt(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCultureCatalogEntry = defineCreateObjectAction({
  objectType: objCultureCatalogEntry,
  apiName: "register-culture-catalog-entry",
  displayName: "Register Culture Catalog Entry",
  description: "Adds a new source-verified culture catalog entry for Kenya, requiring a fetched source URL.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    catalogKey: reqStr(),
    category: reqStr(),
    summary: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditLedgerRecord = defineCreateObjectAction({
  objectType: objAuditLedgerRecord,
  apiName: "seal-audit-ledger-record",
  displayName: "Seal Audit Ledger Record",
  description: "Marks an audit ledger record as immutable, preventing further modification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ledgerId: reqStr(),
    eventTimestamp: reqTs(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateStatuteProvision = defineCreateObjectAction({
  objectType: objStatuteProvision,
  apiName: "validate-statute-provision",
  displayName: "Validate Statute Provision",
  description: "Checks a statute provision against its parent regulation for consistency and currency.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    provisionId: reqStr(),
    chapter: reqStr(),
    section: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
