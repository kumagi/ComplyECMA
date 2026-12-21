/*---
description: lumen bytecode::array_fold::tests::dense_sum_preserves_order_and_restarts_before_observable_reads
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const sum = (a, b) => a + b;
        const fold = a => a.reduce(sum, 0);
        const log = [];
        const a = [1e20, 1, -1e20, 1, 2, 3, 4, 5];
        log.push(fold(a), Object.is(Array(8).fill(-0).reduce(sum, -0), -0));
        Object.defineProperty(a, 6, {get() { log.push('get'); a[7] = 'x'; return 4; }});
        log.push(fold(a));
        const b = Array(8).fill(1);
        delete b[4];
        const proto = Object.create(Array.prototype);
        proto[4] = 2;
        Object.setPrototypeOf(b, proto);
        log.push(fold(b));
        log.push(fold([1,2,3,4,5,6,7,{valueOf(){ log.push('convert'); return 8; }}]));
        log.push([1,2,3,4,5,6,7,8].reduce((a,b=1)=>a-b, 0));
        checkEval(log.join(','), "15,true,get,10x,9,convert,36,-36");
    

;__ce.end(undefined);
