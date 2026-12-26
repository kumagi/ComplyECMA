/*---
description: jint ArrayUnshiftNoArgumentsTests::ArgumentsStillShiftTheDenseFastPath
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = [3, 4]; var r = a.unshift(1, 2); checkEval(r + ' ' + a.join(','), "4 1,2,3,4");

;__ce.end(undefined);
