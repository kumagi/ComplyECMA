/*---
description: jillclimb error_conditions::escaped_keyword
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "[tr\\u0075e] = [0]");

;__ce.end(undefined);
