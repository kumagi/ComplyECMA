/*---
description: lumen labelled_break_closes_iterator_and_preserves_outer_handler
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if(!x) throw new Error('assertion'); }
function runChecks() { 
        function run() {
            let closed = 0;
            const iter = {
                [Symbol.iterator]() { return this; },
                next() { return {done:false, value:42}; },
                return() { closed++; return {}; }
            };
            try {
                done: {
                    for (const item of iter) {
                        try { if (item === 42) break done; }
                        catch (e) { return -1; }
                        return -2;
                    }
                    return -3;
                }
                throw 7;
            } catch (e) { return closed + e; }
        }
        for (let i = 0; i < 100; ++i) assert(run() === 8);
         } runChecks();
checkEval('passed', "passed");

;__ce.end(undefined);
