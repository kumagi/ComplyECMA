/*---
description: jillclimb regexp_builtin::provider::grammar_growth_errors
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let a = ((((((((((1+2+3+4+5+6)))))))))); checkEval(a * 2, "42");

;__ce.end(undefined);
