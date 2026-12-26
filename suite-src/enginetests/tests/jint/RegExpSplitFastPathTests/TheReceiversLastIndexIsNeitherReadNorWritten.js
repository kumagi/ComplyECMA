/*---
description: jint RegExpSplitFastPathTests::TheReceiversLastIndexIsNeitherReadNorWritten
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const g = /,/g; g.lastIndex = 7; 'a,b'.split(g);
const y = /,/y; y.lastIndex = 1; 'a,b'.split(y);
let coerced = 0;
const o = /,/; o.lastIndex = { valueOf() { coerced++; return 0; } }; 'a,b'.split(o);
checkEval(JSON.stringify([g.lastIndex, y.lastIndex, coerced]), "[7,1,0]");

;__ce.end(undefined);
