/*---
description: jillclimb guest_realm::revocation_on_the_final_environment_view
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("try {\n  child();\n} catch (e) {\n  42;\n}\n"), "42");

;__ce.end(undefined);
