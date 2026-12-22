/*---
description: jillclimb parser::many_private_names
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "class C { m(x) { return #φ8191 in x; }");

;__ce.end(undefined);
