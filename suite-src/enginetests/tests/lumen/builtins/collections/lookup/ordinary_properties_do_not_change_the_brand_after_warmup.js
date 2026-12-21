/*---
description: lumen builtins::collections::lookup::tests::ordinary_properties_do_not_change_the_brand_after_warmup
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if(!x) throw new Error('assertion'); } function drive() { 
            const m=new Map([[1,2]]);
            function get(c,k){return c.get(k);}
            for(let i=0;i<1000;i++) assert(get(m,1)===2);
            m.__ck='Set';
            assert(get(m,1)===2);
            m.__ck='Map';assert(get(m,1)===2);
         } drive(); checkEval('passed', "passed");

;__ce.end(undefined);
