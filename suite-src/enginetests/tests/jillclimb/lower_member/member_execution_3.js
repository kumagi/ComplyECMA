/*---
description: jillclimb lower_member::member_execution_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval("A\u030A"["normalize"]?.("NFC") === "\u00C5", "true");


;__ce.end(undefined);
