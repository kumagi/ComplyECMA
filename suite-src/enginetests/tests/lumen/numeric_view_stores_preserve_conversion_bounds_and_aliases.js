/*---
description: lumen numeric_view_stores_preserve_conversion_bounds_and_aliases
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function put(a,k,v) { return a[k]=v }
        function assert(x) { if (!x) throw Error('store') }
        let b=new ArrayBuffer(8,{maxByteLength:32});
        let a=new Uint8Array(b,2), fixed=new Uint8Array(b,2,6), alias=new Uint8Array(b);
        for(let k=0;k<200;k++) assert(put(a,k%6,k+256)===k+256 && alias[k%6+2]===k);
        put(fixed,-0,513); assert(alias[2]===1);
        b.resize(4); put(fixed,0,4); assert(alias[2]===1);
        let calls=0, value={valueOf(){ calls++; b.resize(12); return 259 }};
        assert(put(a,7,value)===value && a[7]===3 && calls===1);
        put(a,1.5,value); assert(calls===2 && a[1.5]===undefined);
        let caught=0;
        try { put(new BigInt64Array(1),0,2) } catch(e) { caught+=e instanceof TypeError }
        try { put(a,50,1n) } catch(e) { caught+=e instanceof TypeError }
        assert(caught===2);
        let wide=new Uint32Array(1);
        for (let x of [1e20,-1e20,2**63,1e40,Infinity,NaN]) {
            put(wide,0,x); assert(wide[0]===(x>>>0));
        }
        let clamped=new Uint8ClampedArray(2);
        put(clamped,0,2.5);put(clamped,1,3.5);assert(clamped.join()==='2,4');
        $262.detachArrayBuffer(b); put(a,0,7); assert(a[0]===undefined);
        checkEval('ok', "ok");
    

;__ce.end(undefined);
