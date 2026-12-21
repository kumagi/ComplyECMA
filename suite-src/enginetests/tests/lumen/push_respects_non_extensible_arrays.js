/*---
description: lumen push_respects_non_extensible_arrays
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [onlyStrict]
---*/
'use strict';
function assert(x) { if (!x) throw new Error('assertion'); }

        for (const a of [[], [1], new Array(3)]) {
            const len = a.length;
            Object.preventExtensions(a);
            assert(a.push() === len);
            let threw = false;
            try { a.push(2, 3); } catch (e) { threw = true; assert(e instanceof TypeError); }
            assert(threw && a.length === len && !Object.hasOwn(a, len));
        }
        const ordinary = [1];
        assert(ordinary.push(2, 3) === 3 && ordinary.join() === '1,2,3');
    
checkEval('passed', "passed");

;__ce.end(undefined);
