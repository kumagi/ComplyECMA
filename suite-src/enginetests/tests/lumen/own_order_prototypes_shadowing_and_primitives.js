/*---
description: lumen own_order_prototypes_shadowing_and_primitives
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if (!x) throw new Error('assertion'); }

        function keys(obj) { let out=''; for(const k in obj) out+=k+','; return out; }
        const p={hidden:1,inherited:1}, o=Object.create(p);
        o.z=1; o[2]=1; o[1]=1; o.a=1; o[Symbol('s')]=1;
        Object.defineProperty(o,'hidden',{value:2,enumerable:false});
        for(let i=0;i<300;i++) {
            assert(keys(o)==='1,2,z,a,inherited,');
            assert(keys('😀x')==='0,1,2,' && keys(null)==='' && keys(undefined)==='');
        }
    
checkEval('passed', "passed");

;__ce.end(undefined);
