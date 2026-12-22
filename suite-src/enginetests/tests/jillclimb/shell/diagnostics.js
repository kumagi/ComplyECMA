/*---
description: jillclimb shell::diagnostics
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "/* λ */ \"\\xGG\"\n/* λ */ \"unfinished\nnew RegExp(\"*\")\nnew RegExp(\"x{2,1}\")\nlet touches = 0; throw Object.defineProperty(new Error(), \"message\", { get() { touches++; } })\nthrow new Error(\"line\\nbreak\")\ntouches + 42\n.exit\n");

;__ce.end(undefined);
