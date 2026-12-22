/*---
description: jillclimb parse_scope::private_membership_scope_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "(class { #x = #y == o })");

;__ce.end(undefined);
