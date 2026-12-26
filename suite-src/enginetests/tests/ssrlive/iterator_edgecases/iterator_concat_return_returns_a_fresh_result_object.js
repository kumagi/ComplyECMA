/*---
description: ssrlive/javascript iterator_edgecases::iterator_concat_return_returns_a_fresh_result_object
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const underlyingResult = { done: false, value: 1 };
        const source = {
            next: function() { return { done: false, value: 1 }; },
            return: function() { return underlyingResult; },
            [Symbol.iterator]: function() { return this; }
        };
        const iterator = Iterator.concat(source);
        iterator.next();
        const result = iterator.return();
        if (result === underlyingResult) throw new Error("concat returned the underlying result object");
        if (result.done !== true || result.value !== undefined) {
            throw new Error("concat returned an incorrect iterator result");
        }
        checkEval(true, "true");
    

;__ce.end(undefined);
