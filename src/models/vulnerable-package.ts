import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VulnerablePackage = {
  /** The name of the vulnerable package. */
  name?: string;
  /** The version of the vulnerable package. */
  version?: string;
  /** The source layer hash of the vulnerable package. */
  sourceLayerHash?: string;
  /** The epoch of the vulnerable package. */
  epoch?: number;
  /** The release of the vulnerable package. */
  release?: string;
  /** The architecture of the vulnerable package. */
  arch?: string;
  /** The package manager of the vulnerable package. */
  packageManager?: string;
  /** The file path of the vulnerable package. */
  filePath?: string;
  /** The version of the package that contains the vulnerability fix. */
  fixedInVersion?: string;
  /** The code to run in your environment to update packages with a fix available. */
  remediation?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vulnerablePackageSchema: Schema<VulnerablePackage> = s.object<VulnerablePackage>(
  {
    name: s.optional(s.string()),
    version: s.optional(s.string()),
    sourceLayerHash: s.optional(s.string()),
    epoch: s.optional(s.int()),
    release: s.optional(s.string()),
    arch: s.optional(s.string()),
    packageManager: s.optional(s.string()),
    filePath: s.optional(s.string()),
    fixedInVersion: s.optional(s.string()),
    remediation: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
