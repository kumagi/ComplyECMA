/*---
description: lumen bytecode::object_literal::tests::spread_literal_preserves_order_symbols_and_abrupt_completion
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function copy(x, y) { return {a: 0, ...x, ...y, b: 4}; }
            const key = Symbol();
            let reads = 0;
            const src = {get a() { reads++; delete this.b; return 2 }, b: 3, [key]: 5};
            Object.defineProperty(src, "hidden", {value: 9});
            for (let i = 0; i < 50; ++i) {
                const out = copy(src, null);
                if (out.a !== 2 || out.b !== 4 || out[key] !== 5 || "hidden" in out ||
                    Object.keys(out).join() !== "a,b" || reads !== i + 1) throw "copy";
            }
            try {
                copy({get a(){ throw 42 }}, src);
                throw "missed";
            } catch (e) { if (e !== 42 || reads !== 50) throw "order"; }
            checkEval("passed", "passed");
        

;__ce.end(undefined);
