/**
 * @amlplugins/groq-batch
 *
 * Thin namespaced re-export of the native groq-sdk SDK.
 *
 * Symmetry rule (.claude/rules/definitions/ageni.md): every @amlplugins/google-*
 * package shares this shape — a single root index re-exporting the wrapped
 * vendor SDK with zero domain modeling on top.
 *
 * Groq Batch — async JSONL batch inference at 50% discount with 24h SLO.
 */

import * as _sdk from "groq-sdk";
export * from "groq-sdk";
export { _sdk as sdk };
export default _sdk;
