/*---
description: jillclimb shared_store::changing_registry_cannot_redirect_existing_authority_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("try {\n  v[0] = 99;\n} catch (e) {\n  33;\n}\n"), "33");

;__ce.end(undefined);
