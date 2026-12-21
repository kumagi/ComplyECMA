/*---
description: lumen computed_proto_is_data_and_duplicate_order_is_preserved
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if(!x) throw new Error('assertion'); }

        function make(v) { return {['b']:1,['1']:2,[('a')]:3,['b']:v,['__proto__']:v}; }
        const value={};
        for(let i=0;i<300;i++) {
            const o=make(value);
            assert(Object.getPrototypeOf(o)===Object.prototype);
            assert(o.__proto__===value && o.b===value && Object.keys(o).join(',')==='1,b,a,__proto__');
            const d=Object.getOwnPropertyDescriptor(o,'__proto__');
            assert(d.value===value && d.writable && d.enumerable && d.configurable);
        }
    
checkEval('passed', "passed");

;__ce.end(undefined);
