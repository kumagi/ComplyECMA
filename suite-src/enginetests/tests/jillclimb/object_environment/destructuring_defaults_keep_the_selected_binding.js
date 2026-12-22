/*---
description: jillclimb object_environment::destructuring_defaults_keep_the_selected_binding
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "{ value: x = (delete object.x, 5) } = {}");

;__ce.end(undefined);
