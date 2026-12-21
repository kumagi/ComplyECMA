/*---
description: lumen bytecode::activation::tests::captured_block_constants_keep_their_initialization_and_identity
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function make(value, early) {
                if (value) {
                    const read = () => saved;
                    if (early) return read;
                    const saved = value;
                    { let saved = 0; saved++; if (saved !== 1) throw 'shadow'; }
                    return [read, () => { saved = -1; }];
                }
                return null;
            }
            function choose(value) {
                switch (value) {
                    case 0: return () => result;
                    default: const result = value; return () => result;
                }
            }
            function unpack(obj) {
                if (obj) {
                    const {value: saved} = obj;
                    return () => saved;
                }
            }
            for (let i = 1; i <= 120; i++) {
                if (unpack({value: i})() !== i) throw 'object';
                const a = make(i, false), b = make(i + 1, false);
                if (make(0, false) !== null || b[0]() !== i+1 || choose(i)() !== i) throw 'value';
                try { a[1](); throw 'write'; } catch (e) { if (!(e instanceof TypeError)) throw e; }
                if (a[0]() !== i) throw 'changed';
                for (const read of [make(i, true), choose(0)]) {
                    try { read(); throw 'tdz'; } catch (e) { if (!(e instanceof ReferenceError)) throw e; }
                }
            }
            checkEval('passed', "passed");
        

;__ce.end(undefined);
