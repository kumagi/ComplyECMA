/*---
description: lumen leaf_view_calls_recheck_guards_before_the_only_write
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function assert(b) { if (!b) throw Error("leaf"); }
        let hits=0;
        function test(){ hits++; return false; }
        function load(o,i){ if(o.ready || test()) return o.data[i+o.start]; return -1; }
        function save(o,i,v){ if(o.ready || test()) o.data[i+o.start]=v; }
        function put(i,v){ this.data[i]=v; }
        function write(o,i,v){ o.data[i]=v; }
        let o={ready:true,data:new Uint8Array(8),start:1,put};
        function run(o,n) {
            for(let i=0;i<n;i++) {
                assert(save(o,1,i+256)===undefined && load(o,1)===(i&255));
                assert(o.put(3,i)===undefined && o.data[3]===(i&255));
                write(o,5,-i); assert(o.data[5]===(-i&255));
            }
        }
        run(o,800);
        assert(hits===0);
        o.ready=false; save(o,1,90); assert(load(o,1)===-1 && hits===2 && o.data[2]===31);
        o.ready=true;
        for(let Kind of [Int8Array,Uint16Array,Int16Array,Uint32Array,Int32Array,
                         Float32Array,Float64Array,Uint8ClampedArray]) {
            o.data=new Kind(6);
            for(let v of [-0,NaN,Infinity,-Infinity,0.5,-2.75,4294967300,1e30]) {
                save(o,1,v); assert(Object.is(load(o,1),new Kind([v])[0]));
            }
        }
        let buf=new ArrayBuffer(8,{maxByteLength:16}); o.data=new Uint8Array(buf);
        run(o,300); buf.resize(1);
        save(o,1,7); assert(load(o,1)===undefined);
        buf.resize(8); save(o,1,42); assert(load(o,1)===42);
        save(o,1.5,22); assert(load(o,1.5)===undefined && load(o,1)===42);
        let old=o.data;
        save(o,1,{valueOf(){o.data=new Uint8Array(8); hits++;return 17}});
        assert(hits===3 && old[2]===17 && o.data[2]===0);
        Object.defineProperty(o,'ready',{get(){hits++;return true}});
        let calls=0; o.data=new Proxy({}, {set(t,k,v){calls++;t[k]=v;return true}});
        save(o,1,28); assert(calls===1 && hits===4 && load(o,1)===28 && hits===5);
        checkEval("passed", "passed");
        

;__ce.end(undefined);
