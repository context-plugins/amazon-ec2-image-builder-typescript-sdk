import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The action to perform on the paused workflow step. RESUME completes the waiting step, and the
 * workflow continues. STOP fails the step, and the step's onFailure setting determines whether the
 * workflow continues or aborts. The workflow step must be in a waiting state to accept an action.
 * The request fails if the step has already timed out or been actioned.
 */
export const Action = {
  Resume: "RESUME",
  Stop: "STOP",
} as const;
export type Action = (typeof Action)[keyof typeof Action] | (string & {});

export const actionSchema: EnumSchema<Action> = s.enumOf<Action>(Action);
