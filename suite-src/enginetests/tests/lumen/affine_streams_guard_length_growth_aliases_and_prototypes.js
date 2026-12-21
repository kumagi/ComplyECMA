/*---
description: lumen affine_streams_guard_length_growth_aliases_and_prototypes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function copy(a,b) {
            for(let i=0; i<a.length; ++i) b[i]=a[i];
            return b;
        }
        function calc(a,b,n) {
            let s=0;
            for(let i=0;i<n;i++) s+=a[i]*b[i];
            return s;
        }
        for(let C of [Int8Array, Uint8Array, Uint8ClampedArray, Int16Array, Uint16Array,
                      Int32Array, Uint32Array, Float32Array, Float64Array]) {
            let a=new C(72).subarray(3,70);
            a[0]=-5.25; a[1]=4294967295; a[4]=-0; a[66]=NaN;
            for(let k=0;k<20;k++) {
                let b=copy(a, k%2 ? [] : new Array(67));
                if(b.length!==67 || Object.keys(b).length!==67) throw Error("length");
                for(let j=0;j<67;j++) if(!Object.is(a[j],b[j])) throw Error("copy");
                b.push(99); delete b[3];
                if(b[67]!==99 || 3 in b) throw Error("mutation");
            }
        }
        let a=new Uint8Array([2,3,4]);
        if(calc(a,a,3)!==29 || !Number.isNaN(calc(a,a,4))) throw Error("bounds");
        let gets=0, sets=0;
        let p=Object.create(Array.prototype);
        Object.defineProperty(p, "1",{set(v){sets+=v}});
        let out=Object.setPrototypeOf([],p);
        copy(a,out);
        if(sets!==3 || out[1]!==undefined || out[2]!==4) throw Error("setter");
        Object.defineProperty(a,"length",{get(){++gets;return 2;}});
        if(copy(a,[]).join()!=="2,3" || gets!==3) throw Error("getter");
        let frozen=Object.freeze([]);
        copy(a,frozen);
        if(frozen.length!==0) throw Error("frozen");
        let holes=new Array(3);
        copy(holes,holes);
        if(!holes.hasOwnProperty("0") || holes[0]!==undefined) throw Error("alias");
        let x=new ArrayBuffer(8,{maxByteLength:16});
        let t=new Uint16Array(x);
        t[0]=77;
        if(copy(t,[]).length!==4) throw Error("first");
        x.resize(6);
        if(copy(t,[]).join()!=="77,0,0") throw Error("shrink");
        x.transfer();
        if(copy(t,[]).length!==0) throw Error("detach");
        checkEval("passed", "passed");
    

;__ce.end(undefined);
