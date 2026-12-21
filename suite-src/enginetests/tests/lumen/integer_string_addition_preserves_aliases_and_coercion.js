/*---
description: lumen integer_string_addition_preserves_aliases_and_coercion
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(ok) { if (!ok) throw Error('assertion failed'); }
             function run() { 
        function render(x, s) { return x + s + x; }
        const values = [0, -0, -1, 2147483647, -2147483648, 2147483648,
                        -2147483649, 1.25, NaN, Infinity, -Infinity];
        for (let i=0; i<100; i++) {
            for (const x of values) {
                const s = "\ud800*\udfff";
                const expected = String(x);
                assert(render(x,s) === expected + s + expected);
                assert(s === "\ud800*\udfff");
            }
        }
        let calls = 0;
        assert(render({valueOf(){return ++calls;}}, "a") === "1a2");
        assert(calls === 2);
         } run(); checkEval('passed', "passed");

;__ce.end(undefined);
