/*---
description: jint ErrorMessageSideEffectTests::AFailedStrictAssignmentCoercesTheComputedKeyExactlyOnce
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [onlyStrict]
---*/
'use strict';
var count = 0;
var key = { toString: function () { count++; return 'p'; } };
var frozen = Object.freeze({ p: 1 });
try { frozen[key] = 2; } catch (e) { }
checkEval(count, "1");

;__ce.end(undefined);
