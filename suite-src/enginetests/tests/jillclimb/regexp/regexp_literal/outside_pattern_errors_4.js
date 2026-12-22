/*---
description: jillclimb regexp::regexp_literal::outside_pattern_errors_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(/a{/.test("a{") && /\]/v.test("]") && /x\{/u.test("x{"), "true");


;__ce.end(undefined);
