/*---
description: jint ArrayTests::HoleReadFindsInheritedIndexOnArrayPrototype
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = [1, , 3];
var before = [a[1], 1 in a, a[10], 10 in a];
Array.prototype[1] = 'ap';
Object.prototype[10] = 'op';
var after = [a[1], 1 in a, a[10], 10 in a];
checkEval(JSON.stringify([before, after]), "[[null,false,null,false],[\"ap\",true,\"op\",true]]");

;__ce.end(undefined);
