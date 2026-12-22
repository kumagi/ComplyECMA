/*---
description: jillclimb template::tagged_execution_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(String.raw`\xZ${42}\n` === "\\xZ42\\n", "true");


;__ce.end(undefined);
