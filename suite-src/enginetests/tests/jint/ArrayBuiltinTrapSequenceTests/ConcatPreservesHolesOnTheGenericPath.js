/*---
description: jint ArrayBuiltinTrapSequenceTests::ConcatPreservesHolesOnTheGenericPath
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = [1, , 3];
a.constructor = { [Symbol.species]: Array };
var b = a.concat();
checkEval([b.length, 0 in b, 1 in b, 2 in b].join(','), "3,true,false,true");

;__ce.end(undefined);
