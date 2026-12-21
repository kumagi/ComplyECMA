/*---
description: lumen dense_misses_keep_sparse_keys_prototypes_and_typed_receivers_separate
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function store(a, i, v) { return a[i] = v; }
        let x=[], y=[], view=new Uint8Array(130);
        for(let i=0; i<130; i++) {
            store(x, i, i);
            store(y, i, i+1);
            store(view, i, i+256);
        }
        if(x[64] !== 64 || y["64"] !== 65 || view[64] !== 64) throw Error("keys");
        delete x[64];
        let hits=0;
        let proto=Object.create(Array.prototype);
        Object.defineProperty(proto,"64",{set(v){++hits;this.saved=v}});
        Object.setPrototypeOf(x,proto);
        if(store(x,64,777) !== 777 || x.saved !== 777 || hits !== 1) throw Error("setter");
        store(y, 16383, "before");
        store(y, 16384, "after");
        store(y, 1000000, "sparse");
        if (y.length !== 1000001 || y["16383"] !== "before" || y["16384"] !== "after"
            || y["1000000"] !== "sparse" || x.length !== 130) throw Error("sparse");
        checkEval("passed", "passed");
        

;__ce.end(undefined);
