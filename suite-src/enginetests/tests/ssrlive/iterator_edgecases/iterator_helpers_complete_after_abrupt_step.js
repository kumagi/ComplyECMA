/*---
description: ssrlive/javascript iterator_edgecases::iterator_helpers_complete_after_abrupt_step
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const names = ["map", "filter", "drop", "take", "flatMap", "concat"];
        for (const name of names) {
            let nextCalls = 0;
            const source = {
                next: function() {
                    nextCalls++;
                    throw 1;
                },
                return: function() { return {}; },
                [Symbol.iterator]: function() { return this; }
            };
            let helper;
            if (name === "concat") helper = Iterator.concat(source);
            else {
                const iterator = Iterator.from(source);
                if (name === "map") helper = iterator.map(function(value) { return value; });
                else if (name === "filter") helper = iterator.filter(function() { return true; });
                else if (name === "drop") helper = iterator.drop(1);
                else if (name === "take") helper = iterator.take(1);
                else helper = iterator.flatMap(function(value) { return [value]; });
            }

            let threw = false;
            try { helper.next(); } catch (_) { threw = true; }
            if (!threw) throw new Error(name + " did not propagate next() failure");

            const afterThrow = helper.next();
            if (afterThrow.done !== true || afterThrow.value !== undefined) {
                throw new Error(name + " did not complete after abrupt completion");
            }
            if (nextCalls !== 1) throw new Error(name + " stepped the source after completion");
            const afterReturn = helper.return();
            if (afterReturn.done !== true || afterReturn.value !== undefined) {
                throw new Error(name + " return() did not preserve completed state");
            }
        }
        checkEval(true, "true");
    

;__ce.end(undefined);
