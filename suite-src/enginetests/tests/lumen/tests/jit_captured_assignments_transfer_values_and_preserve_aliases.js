/*---
description: lumen tests::jit_captured_assignments_transfer_values_and_preserve_aliases
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function make(seed) {
                let current=seed;
                function read(){return current}
                function write(v){current=v}
                return [read,write];
            }
            const [read,write]=make(42);
            const shared={x:6};
            const values=[shared,shared,42,1n,NaN,Infinity,null,Symbol('yes'),false,'text'];
            for(let i=0;i<3000;i++) {
                const v=i%13===0?{i}:values[i%values.length];
                write(v);
                if(!Object.is(v,read())) throw 'write';
                write(read());
                if(i%100===0)$262.gc();
                if(!Object.is(v,read())) throw 'alias';
            }
            checkEval('ok', "ok");
            

;__ce.end(undefined);
