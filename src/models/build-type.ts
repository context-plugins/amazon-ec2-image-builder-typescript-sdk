import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the type of build that created this image. The build can be initiated in the following
 * ways: USER_INITIATED – A manual pipeline build request. SCHEDULED – A pipeline build initiated by
 * a cron expression in the Image Builder pipeline, or from EventBridge. IMPORT – A VM import
 * created the image to use as the base image for the recipe. IMPORT_ISO – An ISO disk import
 * created the image.
 */
export const BuildType = {
  UserInitiated: "USER_INITIATED",
  Scheduled: "SCHEDULED",
  Import: "IMPORT",
  ImportIso: "IMPORT_ISO",
} as const;
export type BuildType = (typeof BuildType)[keyof typeof BuildType] | (string & {});

export const buildTypeSchema: EnumSchema<BuildType> = s.enumOf<BuildType>(BuildType);
