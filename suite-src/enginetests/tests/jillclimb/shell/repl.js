/*---
description: jillclimb shell::repl
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "let n = 6;\nthrow 1;\nlet = ;\nn * 7\n.exit\nprint(0)\n");

;__ce.end(undefined);
