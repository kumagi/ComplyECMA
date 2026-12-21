/*---
description: lumen tests::jit_closure_parent_reads_and_updates_follow_live_bindings
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function factory(seed) {
                let counter=seed;
                function current(){'use strict';if(this!==undefined)throw 'receiver';return counter}
                return function create(step) {
                    return function update() { counter+=step; return current(); };
                };
            }
            const makeA=factory(0), makeB=factory(500);
            const a=makeA(1), b=makeB(2), c=makeA(3);
            for(let i=0;i<1000;i++) {
                if(a()!==4*i+1 || b()!==502+i*2 || c()!==4*i+4) throw 'scope';
                if(i%100===0)$262.gc();
            }
            checkEval('ok', "ok");
            

;__ce.end(undefined);
