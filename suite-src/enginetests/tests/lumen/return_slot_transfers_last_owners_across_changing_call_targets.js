/*---
description: lumen return_slot_transfers_last_owners_across_changing_call_targets
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function forward(x) { return x; }
        function take(x) { const v=x.value; delete x.value; return v; }
        function read(x) { return x.value; }
        function fail(x) { throw x.value; }
        function relay(fn, n) {
            try {
                return forward(fn({value:{n, label:'item'+n}}));
            } catch (e) {
                return forward(e);
            }
        }
        const targets=[take, read, fail];
        const keep=[];
        for(let n=0;n<1500;n++) keep.push(relay(targets[n%3],n));
        for(let n=0;n<keep.length;n++) {
            if (keep[n].n!==n || keep[n].label!=='item'+n) throw 'lost result';
        }
        checkEval('passed', "passed");
    

;__ce.end(undefined);
