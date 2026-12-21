/*---
description: lumen search_respects_view_bounds_and_exact_element_values
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function eq(a,b) { if (a !== b) throw Error(a + ' !== ' + b); }

        for (const C of [Uint8Array, Uint8ClampedArray, Int8Array, Uint16Array]) {
            const a = new C([99, 0, 10, 1, 10, 99]).subarray(1, 5);
            eq(a.indexOf(99), -1);
            eq(a.lastIndexOf(99), -1);
            eq(a.includes(99), false);
            eq(a.indexOf(-0), 0);
            eq(a.indexOf(10, 2.9), 3);
            eq(a.indexOf(10, -3.9), 1);
            eq(a.indexOf(10, Infinity), -1);
            eq(a.indexOf(10, -Infinity), 1);
            eq(a.lastIndexOf(10), 3);
            eq(a.lastIndexOf(10, undefined), -1);
            eq(a.lastIndexOf(10, NaN), -1);
            eq(a.lastIndexOf(10, Infinity), 3);
            eq(a.lastIndexOf(10, -2.9), 1);
            eq(a.lastIndexOf(0, -4), 0);
            eq(a.lastIndexOf(0, -5), -1);
            eq(a.lastIndexOf(0, -Infinity), -1);
            eq(a.includes(10, -1), true);
            for (const x of [NaN, Infinity, -1, 10.1, 266, '10', true, 10n,
                             { valueOf() { throw Error('coerced needle'); } }]) {
                eq(a.indexOf(x), -1);
                eq(a.lastIndexOf(x), -1);
                eq(a.includes(x), false);
            }
        }
        const u = new Uint8ClampedArray([255, 0]);
        eq(u.indexOf(256), -1);
        eq(u.lastIndexOf(-1), -1);
        eq(u.includes(255), true);
        const signed = new Int8Array([-128, -1, 127]);
        eq(signed.indexOf(-128), 0);
        eq(signed.lastIndexOf(-1), 1);
        eq(signed.includes(255), false);
        const f = new Float64Array([NaN, -0]);
        eq(f.includes(NaN), true);
        eq(f.indexOf(NaN), -1);
        eq(f.lastIndexOf(0), 1);
        const big = new BigInt64Array([2n, 2n]);
        eq(big.lastIndexOf(2n), 1);
        eq(big.indexOf(2), -1);
        const shared = new Uint8Array(new SharedArrayBuffer(3));
        shared[1] = 10;
        eq(shared.indexOf(10), 1);
        eq(shared.lastIndexOf(10), 1);
        eq(shared.includes(10), true);
    
checkEval('passed', "passed");

;__ce.end(undefined);
