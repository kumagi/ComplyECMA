/*---
description: lumen search_revalidates_after_from_index_coercion
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function eq(a,b) { if (a !== b) throw Error(a + ' !== ' + b); }

        for (const method of ['indexOf', 'lastIndexOf', 'includes']) {
            const miss = method === 'includes' ? false : -1;
            const fail = { valueOf() { throw 42; } };
            eq(new Uint8Array(0)[method](1, fail), miss);
            let thrown;
            try { new Uint8Array(1)[method]('1', fail); } catch (e) { thrown = e; }
            eq(thrown, 42);
            const a = new Uint8Array([1, 2]);
            eq(a[method](undefined, {valueOf() { a.buffer.transfer(); return 0; }}),
               method === 'includes' ? true : -1);
            try { a[method](1, fail); } catch (e) { thrown = e; }
            eq(thrown instanceof TypeError, true);
            const b = new ArrayBuffer(5, {maxByteLength: 8});
            const fixed = new Uint8Array(b, 1, 4);
            fixed[0] = 7;
            eq(fixed[method](7, {valueOf() { b.resize(3); return 0; }}), miss);
            const tracking = new Uint8Array(b, 1);
            eq(tracking[method](8, {valueOf() {
                b.resize(8); tracking[2] = 8; return method === 'lastIndexOf' ? 7 : 0;
            }}), miss);
        }
        const b = new ArrayBuffer(5, {maxByteLength: 8});
        const a = new Uint8Array(b, 1);
        a.set([1, 2, 3, 4]);
        eq(a.indexOf(2, {valueOf() { b.resize(3); return -2; }}), -1);
        eq(a.lastIndexOf(1, {valueOf() { b.resize(2); return -1; }}), 0);
        eq(a.includes(undefined, {valueOf() { b.resize(1); return 1; }}), false);
    
checkEval('passed', "passed");

;__ce.end(undefined);
