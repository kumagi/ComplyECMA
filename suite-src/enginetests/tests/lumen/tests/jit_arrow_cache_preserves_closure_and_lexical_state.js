/*---
description: lumen tests::jit_arrow_cache_preserves_closure_and_lexical_state
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function invoke(fn) { const v = fn(); return v; }
        const make = x => [() => x, v => { x = v; }];
        var a = make(3), b = make(5), read = a[0];
        for (let i = 0; i < 10; i++) invoke(read);
;

        function Box(n) {
            this.n = n + 1;
            this.get = () => () => [this.n, arguments[0], new.target === Box].join("/");
        }
        const box = new Box(8);
        const out = [];
        for (let i = 0; i < 50; i++) {
            a[1](i);
            if (invoke(read) !== i || invoke(b[0]) !== 5) throw "aliased";
            if (invoke(invoke(box.get)) !== "9/8/true") throw "lexical";
            try { invoke(() => { throw invoke(read); }); }
            catch (v) { out.push(v); }
        }
        checkEval([out.length, out[49], invoke(read)].join(","), "50,49,49");
    

;__ce.end(undefined);
