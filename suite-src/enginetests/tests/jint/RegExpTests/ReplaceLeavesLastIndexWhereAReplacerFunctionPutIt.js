/*---
description: jint RegExpTests::ReplaceLeavesLastIndexWhereAReplacerFunctionPutIt
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var re = /x/g;
re.lastIndex = 3;
var seen = [];
'0x2x4x6x8'.replace(re, function () { seen.push(re.lastIndex++); return 'y'; });
checkEval(JSON.stringify([seen, re.lastIndex]), "[[0,1,2,3],4]");

;__ce.end(undefined);
