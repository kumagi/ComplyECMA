/*---
description: jillclimb module_jobs::detached_generator_has_no_loader_authority_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("\"return Function('return import(\\\"dep\\\")')\";\n"), "return Function('return import(\"dep\")')");

;__ce.end(undefined);
