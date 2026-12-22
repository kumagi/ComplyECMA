/*---
description: jillclimb parser::captured_private_lookup
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "class D {\n  #inner;\n  read(o) {\n    return this.#inner + o.#outer;\n  }\n}\n");

;__ce.end(undefined);
