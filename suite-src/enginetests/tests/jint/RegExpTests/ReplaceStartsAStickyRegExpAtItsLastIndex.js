/*---
description: jint RegExpTests::ReplaceStartsAStickyRegExpAtItsLastIndex
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var re = /µ/iy;
re.lastIndex = 1;
checkEval(JSON.stringify([re[Symbol.replace]('Xµ', 'Z'), re.lastIndex]), "[\"XZ\",2]");

;__ce.end(undefined);
