/*---
description: jillclimb tail_call::strict_returns_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [onlyStrict]
---*/
"use strict";
let f = n => n ? (null ?? f?.(n - 1)) : 7;
checkEval(f(128), "7");


;__ce.end(undefined);
