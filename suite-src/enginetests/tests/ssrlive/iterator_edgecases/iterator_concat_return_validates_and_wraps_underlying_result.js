/*---
description: ssrlive/javascript iterator_edgecases::iterator_concat_return_validates_and_wraps_underlying_result
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let returnCalls = 0;
        const source = {
            next: function() { return { done: false, value: 1 }; },
            return: function() { returnCalls++; return 1; },
            [Symbol.iterator]: function() { return this; }
        };
        const iterator = Iterator.concat(source);
        iterator.next();
        let threwTypeError = false;
        try { iterator.return(); } catch (error) { threwTypeError = error instanceof TypeError; }
        if (!threwTypeError) throw new Error("concat.return() accepted a primitive result");
        if (returnCalls !== 1) throw new Error("concat.return() did not call the underlying return exactly once");
        const afterThrow = iterator.next();
        if (afterThrow.done !== true || afterThrow.value !== undefined) {
            throw new Error("concat helper did not complete after return() threw");
        }
        const afterReturn = iterator.return();
        if (afterReturn.done !== true || afterReturn.value !== undefined || returnCalls !== 1) {
            throw new Error("concat helper forwarded return() after completion");
        }
        checkEval(true, "true");
    

;__ce.end(undefined);
