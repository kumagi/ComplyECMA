/*---
description: lumen bound_and_constructed_closures_keep_their_original_environment
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if(!x) throw new Error('assertion'); }
function runChecks() { 
        function factory(seed) {
            function Counter(delta) {
                seed += delta;
                if (this instanceof Counter) this.value = seed;
                else return seed;
            }
            return [Counter.bind(null, 2), () => seed, Counter];
        }
        const a = factory(3), b = factory(90);
        for (let k = 0; k < 300; k++) {
            const [increment, read, C] = k % 2 ? a : b;
            const before = read();
            assert(increment() === before + 2);
            const value = new increment();
            assert(value instanceof C && value.value === before + 4);
            assert(read() === before + 4);
            if (k % 43 === 0) $262.gc();
        }
        assert(a[1]() === 603 && b[1]() === 690);
         } runChecks();
checkEval('passed', "passed");

;__ce.end(undefined);
