/*---
description: lumen bytecode::activation::tests::constant_loop_heads_are_captured_per_iteration
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function collect(items) {
                const out = [];
                for (const item of items) {
                    const value = item.value;
                    if (value) out.push(() => item, () => { item = null; });
                }
                for (const item of items) out.push(() => item.value);
                return out;
            }
            const one = {value: 1}, two = {value: 2};
            for (let n=0; n<24; n++) {
                const f = collect([one, {value:0}, two]);
                if (f[0]() !== one || f[2]() !== two) throw 'wrong capture';
                if (f[4]() !== 1 || f[5]() !== 0 || f[6]() !== 2) throw 'sibling capture';
                try { f[1](); throw 'mutable'; } catch(e) { if (!(e instanceof TypeError)) throw e; }
                if (f[0]() !== one) throw 'changed';
            }
            checkEval('passed', "passed");
        

;__ce.end(undefined);
