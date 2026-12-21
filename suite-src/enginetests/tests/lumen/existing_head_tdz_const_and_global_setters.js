/*---
description: lumen existing_head_tdz_const_and_global_setters
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if (!x) throw new Error('assertion'); }

        function tdz(o) { for(k in o) {} let k='initialized'; return k; }
        function constant(o) { const k='initial'; for(k in o) {} return k; }
        function strictFree(o) { 'use strict'; for(missingEnumerationName in o) {} }
        let writes='';
        Object.defineProperty(globalThis,'enumeratedKey',{configurable:true,set(v){writes+=v;}});
        function globalSetter(o) { for(enumeratedKey in o) {} }
        for(let i=0;i<100;i++) {
            try { tdz({a:1}); assert(false); } catch(e) { assert(e instanceof ReferenceError); }
            try { constant({a:1}); assert(false); } catch(e) { assert(e instanceof TypeError); }
            try { strictFree({a:1}); assert(false); } catch(e) { assert(e instanceof ReferenceError); }
            assert(tdz({})==='initialized' && constant({})==='initial');
            strictFree({});
            writes=''; globalSetter({a:1,b:2}); assert(writes==='ab');
        }
        delete globalThis.enumeratedKey;
    
checkEval('passed', "passed");

;__ce.end(undefined);
