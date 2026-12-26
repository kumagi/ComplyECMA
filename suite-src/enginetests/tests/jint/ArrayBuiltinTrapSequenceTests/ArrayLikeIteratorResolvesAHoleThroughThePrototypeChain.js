/*---
description: jint ArrayBuiltinTrapSequenceTests::ArrayLikeIteratorResolvesAHoleThroughThePrototypeChain
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var proto = { 1: 'inherited' };
var arrayLike = Object.create(proto);
arrayLike[0] = 'a';
arrayLike[2] = 'c';
arrayLike.length = 3;
arrayLike[Symbol.iterator] = Array.prototype[Symbol.iterator];
checkEval([...arrayLike].join(','), "a,inherited,c");

;__ce.end(undefined);
