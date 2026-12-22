/*---
description: jillclimb async_iterator::getter_errors_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "return {\n  done: true,\n  get value() {\n    throw reason;\n  },\n};\n");

;__ce.end(undefined);
