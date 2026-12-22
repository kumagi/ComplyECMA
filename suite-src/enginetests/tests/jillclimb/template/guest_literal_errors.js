/*---
description: jillclimb template::guest_literal_errors
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let caught = false;
try {
  eval("'\\u{110000}'");
} catch (e) {
  caught = e instanceof SyntaxError;
}
const parts = (s => s)`\u{110000}`;
checkEval(caught && parts[0] === undefined && parts.raw[0] === "\\u{110000}", "true");


;__ce.end(undefined);
