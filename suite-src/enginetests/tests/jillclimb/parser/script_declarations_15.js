/*---
description: jillclimb parser::script_declarations_15
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("\"use strict\";\nfunction f() {}\nfunction* f() {}\n"), "use strict");

;__ce.end(undefined);
