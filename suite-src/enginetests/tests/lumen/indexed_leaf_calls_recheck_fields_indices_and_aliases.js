/*---
description: lumen indexed_leaf_calls_recheck_fields_indices_and_aliases
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function read(o, i) { return o.bias + o.samples[i + o.start] * 2; }
        function pair(i) { return this.samples[i] + this.samples[i + 1]; }
        let o = {bias:3, samples:new Uint8Array([2,5,7]), start:1, pair};
        for (let i=0; i<500; ++i) {
            if (read(o, i & 1) !== ((i & 1) ? 17 : 13) || o.pair(0) !== 7) throw Error("warm");
        }
        o.samples = new Float64Array([3.25, -4, 2]);
        if (read(o,0) !== -5 || o.pair(0) !== -0.75) throw Error("kind");
        if (!Number.isNaN(read(o,9)) || !Number.isNaN(read(o,0.25))) throw Error("index");
        let count = 0;
        let key = {valueOf(){ ++count; o.samples = [10,20]; return 0; }};
        if (read(o,key) !== -5 || count !== 1 || read(o,0) !== 43) throw Error("order");
        Object.defineProperty(o, "samples", {get(){++count;return [1,7]}});
        if (read(o,0) !== 17 || count !== 2) throw Error("getter");
        let p = {bias:3, samples:null, start:0};
        try { read(p,0); throw Error("missing throw"); } catch(e) {
            if (!(e instanceof TypeError)) throw e;
        }
        checkEval("passed", "passed");
        

;__ce.end(undefined);
