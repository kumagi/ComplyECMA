/*---
description: jint SetTests::HasProperIteratorPrototypeChain
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            // Iterator instance
            var iterator = new Set()[Symbol.iterator]();
            // %SetIteratorPrototype%
            var proto1 = Object.getPrototypeOf(iterator);
            // %IteratorPrototype%
            var proto2 = Object.getPrototypeOf(proto1);
;
checkEval(proto2.hasOwnProperty(Symbol.iterator), "true");
checkEval(!proto1.hasOwnProperty(Symbol.iterator), "true");
checkEval(!iterator.hasOwnProperty(Symbol.iterator), "true");
checkEval(iterator[Symbol.iterator]() === iterator, "true");

;__ce.end(undefined);
