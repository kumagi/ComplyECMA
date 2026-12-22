/*---
description: jillclimb dynamic::sources::retained_functions_cannot_grant_services
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("try {\n  if (f === alias) alias();\n} catch {\n  \"caught\";\n}\n"), "caught");

;__ce.end(undefined);
