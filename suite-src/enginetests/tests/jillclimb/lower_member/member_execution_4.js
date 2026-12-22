/*---
description: jillclimb lower_member::member_execution_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(`a${1 + 2}b${true}\u{dc00}` === "a3btrue\udc00", "true");


;__ce.end(undefined);
