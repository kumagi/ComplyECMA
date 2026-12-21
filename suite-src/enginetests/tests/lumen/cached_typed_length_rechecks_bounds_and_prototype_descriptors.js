/*---
description: lumen cached_typed_length_rechecks_bounds_and_prototype_descriptors
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function check(v) { if(!v)throw Error("length"); }
        function size(a){return a.length;}
        function nested(h){return h.a.length;}
        let b=new ArrayBuffer(8,{maxByteLength:32}), a=new Uint8Array(b), h={a};
        for(let i=0;i<200;i++)check(size(a)===8 && nested(h)===8);
        b.resize(19);
        check(size(a)===19 && nested(h)===19);
        let calls=0;
        Object.defineProperty(a,'length',{configurable:true,get(){calls++;return 42;}});
        check(size(a)===42 && nested(h)===42 && calls===2);
        delete a.length;
        check(size(a)===19);
        Object.defineProperty(Uint8Array.prototype,'length',{configurable:true,value:23});
        check(size(a)===23 && nested(h)===23);
        delete Uint8Array.prototype.length;
        check(size(a)===19);
        let proto=Object.getPrototypeOf(Uint8Array.prototype);
        let desc=Object.getOwnPropertyDescriptor(proto,'length');
        Object.defineProperty(proto,'length',{configurable:true,get(){return this===a?33:22;}});
        check(nested(h)===33);
        Object.defineProperty(proto,'length',desc);
        check(size(a)===19);
        Object.setPrototypeOf(a,{length:64});
        check(size(a)===64 && nested(h)===64);
        checkEval('passed', "passed");
        

;__ce.end(undefined);
