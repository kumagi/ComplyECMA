/*---
description: jint NegativeZeroPropertyKeyTests::EmptyTypedArrayStillHasNoIndexZero
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const a = new Uint8Array(0); checkEval((-0 in a) + ',' + (a[-0] === undefined), "false,true");

;__ce.end(undefined);
