/*---
description: ssrlive/javascript iterator_edgecases::flat_map_closes_outer_but_not_inner_when_inner_step_throws
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let outerReturnCalls = 0;
        let innerReturnCalls = 0;
        const outer = {
            next: function() { return { done: false, value: 1 }; },
            return: function() { outerReturnCalls++; return {}; },
            [Symbol.iterator]: function() { return this; }
        };
        const inner = {
            next: function() { throw 1; },
            return: function() { innerReturnCalls++; return {}; },
            [Symbol.iterator]: function() { return this; }
        };
        const helper = Iterator.from(outer).flatMap(function() { return inner; });
        let threw = false;
        try { helper.next(); } catch (_) { threw = true; }
        if (!threw) throw new Error("flatMap did not propagate inner step failure");
        if (outerReturnCalls !== 1) throw new Error("flatMap did not close the outer iterator");
        if (innerReturnCalls !== 0) throw new Error("flatMap incorrectly closed the inner iterator");
        checkEval(true, "true");
    

;__ce.end(undefined);
