/*---
description: jillclimb lower_resource::resource::declaration_scopes_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "switch(1){case 1: using x=null;}");

;__ce.end(undefined);
