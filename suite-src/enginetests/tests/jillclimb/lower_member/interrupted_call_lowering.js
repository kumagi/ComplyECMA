/*---
description: jillclimb lower_member::interrupted_call_lowering
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(("x"?.padStart)(...[4, String.raw`\n${"π"}`]) === "\\nπx", "true");


;__ce.end(undefined);
