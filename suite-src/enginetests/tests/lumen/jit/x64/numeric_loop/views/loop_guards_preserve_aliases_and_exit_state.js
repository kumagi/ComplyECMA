/*---
description: lumen jit::x64::numeric_loop::views::tests::loop_guards_preserve_aliases_and_exit_state
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function check(x){if(!x) throw Error("guard");}
            var from=new Int32Array(8), to=from.subarray(1), limit=6;
            function propagate(){
                var i=0;
                for (;i<limit;i++) to[i]=from[i]+1;
                return i;
            }
            function shift(a,b,n){
                var i=0;
                for(;i<n;++i) b[i]=a[i]>>1;
                return i;
            }
            for(var r=0;r<80;r++){
                from[0]=r;
                check(propagate()===6 && from[6]===r+6);
                check(shift(from,to,5)===5 && from[5]===(r>>5));
            }
            from=new Float64Array([1,2,3,4]);
            to=new Float64Array(8);
            limit=8;
            check(propagate()===8 && to[3]===5 && Number.isNaN(to[4]));
            from[2]=2**65;
            check(shift(from,to,6)===6 && to[1]===1 && to[2]===0 && to[3]===2);
            var record="";
            to=new Proxy({}, {set(o,k,v){record+=k; if(k==="3") throw 100;return true;}});
            try{propagate();}catch(e){check(e===100);}
            check(record==="0123");
            var buf=new ArrayBuffer(32,{maxByteLength:80});
            to=new Int32Array(buf);
            from=new Int32Array([6,7,8,9,10,11,12,13]);
            check(propagate()===8 && to[7]===14);
            buf.resize(12);
            check(propagate()===8 && to[2]===9 && to[3]===undefined);
            buf.resize(80);
            check(propagate()===8 && to[7]===14);
            checkEval(true, "true");
        

;__ce.end(undefined);
