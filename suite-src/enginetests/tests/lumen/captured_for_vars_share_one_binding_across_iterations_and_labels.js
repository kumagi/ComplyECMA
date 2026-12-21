/*---
description: lumen captured_for_vars_share_one_binding_across_iterations_and_labels
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if(!x) throw new Error('assertion'); }
function runChecks() { 
        function collect(seed) {
            var i = seed;
            const first = () => i;
            const reads = [];
            for (var i, j = i + 2; i < j; i++) {
                reads.push(() => [i, j]);
            }
            for (var i = j + 1; i < j + 2; ++i) {}
            return [first, reads];
        }
        function search(n) {
            const read = () => i;
            try {
                for (var i = 0; i < n; i++) {
                    a: b: {
                        skip: if (i === 0) break skip;
                        if (i === 0) continue;
                        if (i === 1) break a;
                        if (i === 2) break;
                        throw 100;
                    }
                }
                throw read();
            } catch (value) { return value; }
        }
        for (let k = 0; k < 150; k++) {
            const [read, entries] = collect(k);
            assert(read() === k + 4 && entries.length === 2);
            assert(entries[0]()[0] === k + 4 && entries[1]()[1] === k + 2);
            assert(search(10) === 2);
            for (var named = function() {};;) { assert(named.name === "named"); break; }
        }
         } runChecks();
checkEval('passed', "passed");

;__ce.end(undefined);
