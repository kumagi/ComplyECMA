/*---
description: lumen jit::x64::scalar::region::integers::tests::call_ranges_depend_on_current_view_and_function
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var src=new Uint16Array([0,65535,42,9,7,4,20,6]), dst=new Uint32Array(8);
            function nonnegative(x){ if(x>=0) return x; return 0-x; }
            function apply(n){
                var i=0,h=9;
                while(true){
                    var a=src[i],b=src[i^1];
                    if(nonnegative(a)<nonnegative(b)) h=(h+a)|0;
                    else h=(h-b)|0;
                    dst[i]=h^i;
                    i=(i+1)|0;
                    if(i>=n)break;
                }
                return h;
            }
            for(var j=0;j<500;++j)apply(8);
            function check(v){if(!v)throw Error("range");}
            check(apply(8)===9);
            var orig=src;
            src=new Int16Array(src.buffer);
            check(apply(8)===9 && dst[0]===9);
            src=orig;
            var log=[];
            nonnegative=new Proxy(nonnegative,{apply(f,self,args){
                log.push(args[0]); if(log.length===5)throw 11;
                return -args[0];
            }});
            try {apply(8);throw Error("missing throw");}catch(e){check(e===11);}
            check(log.join()==="0,65535,65535,0,42" && dst[0]===(9-65535>>>0));
            checkEval(true, "true");
        

;__ce.end(undefined);
