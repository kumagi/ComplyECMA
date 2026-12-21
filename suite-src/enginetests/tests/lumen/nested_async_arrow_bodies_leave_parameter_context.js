/*---
description: lumen nested_async_arrow_bodies_leave_parameter_context
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [onlyStrict]
---*/
'use strict';
function assert(x) { if (!x) throw new Error('assertion'); }

        const g = async (p = async (q) => await q) => 1;
        const h = async (p = async q => await q) => 1;
        const block = async (p = async () => { await null; }) => 1;
        const plain = (p = async q => await q) => p;
        assert(typeof g === 'function' && typeof h === 'function');
        assert(typeof block === 'function' && typeof plain() === 'function');
        for (const source of [
            'async (p = await 1) => 1',
            'async (p = async q => await q, r = await 1) => 1',
            'async (p = async (q = await 1) => q) => 1'
        ]) {
            let threw = false;
            try { eval(source); } catch (e) { threw = true; assert(e instanceof SyntaxError); }
            assert(threw);
        }
    
checkEval('passed', "passed");

;__ce.end(undefined);
