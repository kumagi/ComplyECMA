/*---
description: lumen captured_slots_keep_ownership_across_recursion_and_reassignment
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if(!x) throw new Error('assertion'); }
function runChecks() { 
        function recurse(n, seed) {
            let x = seed;
            const read = () => x;
            if (n) {
                const inner = recurse(n - 1, {n});
                assert(x === seed && inner() !== x);
            }
            x = {seed};
            x = read().seed;
            assert(x === seed);
            x = 123456789012345678901234567890n;
            assert(read() === x);
            x = Symbol("fresh");
            assert(read() === x);
            x = "value" + n;
            assert(read() === x);
            x = seed;
            return read;
        }
        for (let i = 0; i < 250; i++) {
            const o = {i};
            const inspect = recurse(3, o);
            if (i % 50 === 0) $262.gc();
            assert(inspect() === o);
        }
         } runChecks();
checkEval('passed', "passed");

;__ce.end(undefined);
