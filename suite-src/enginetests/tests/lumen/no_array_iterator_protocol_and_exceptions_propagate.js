/*---
description: lumen no_array_iterator_protocol_and_exceptions_propagate
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if (!x) throw new Error('assertion'); }

        function keys(o) { let out=''; for(const k in o) out+=k; return out; }
        const old=Array.prototype[Symbol.iterator];
        Array.prototype[Symbol.iterator]=function(){throw new Error('unexpected iterator');};
        assert(keys({a:1,b:2})==='ab');
        Array.prototype[Symbol.iterator]=old;
        const token={};
        const p=new Proxy({}, {ownKeys(){throw token;}});
        try { keys(p); assert(false); } catch(e) { assert(e===token); }
        function body(o) { for(const k in o) throw token; }
        try { body({a:1}); assert(false); } catch(e) { assert(e===token); }
    
checkEval('passed', "passed");

;__ce.end(undefined);
