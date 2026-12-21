/*---
description: lumen bytecode::array_search::unary_comparisons_use_live_bindings_and_stop_before_getters
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function check() {
            const a = [1, 2, 3, 2, NaN];
            let key = 2;
            const eq = x => x === key;
            const ne = x => key !== x;
            for (let k = 0; k < 20; ++k) {
                key = k % 3 + 1;
                if (!a.some(eq) || a.every(ne) || a.find(eq) !== key ||
                    a.findLastIndex(eq) !== (key === 2 ? 3 : key - 1)) throw 1;
            }
            key = NaN;
            if (a.some(eq) || !a.every(ne) || !a.includes(key)) throw 2;
            key = 2;
            Object.defineProperty(a, 2, {get(){throw 3}});
            return a.findIndex(eq);
        }
        checkEval(check(), "1");
    

;__ce.end(undefined);
