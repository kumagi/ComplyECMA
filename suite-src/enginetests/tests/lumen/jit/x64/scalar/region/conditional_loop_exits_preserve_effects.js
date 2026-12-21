/*---
description: lumen jit::x64::scalar::region::tests::conditional_loop_exits_preserve_effects
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var a=new Int32Array(128), b=new Float64Array(128), c=new Uint16Array(128);
            function adjust(v) { if (v<0) return 0-v; return v+2; }
            function accumulate(n,x) {
                var i=0, seed=x;
                while(true) {
                    var z=a[i]+x;
                    if (adjust(z) < adjust(b[i])) {
                        b[i]=z;
                        c[i]=a[i]+seed;
                    } else {
                        a[i]=b[i]+seed;
                    }
                    seed=(c[i]+seed)|0;
                    i=(i+1)|0;
                    if(i>=n) break;
                }
                return seed;
            }
            var hash=0;
            for(var k=0;k<700;++k) hash=(hash*9+accumulate(120,k-350))|0;
            var result = [hash,accumulate(130,1)];
            var log="",old=a;
            adjust=function(v){log+="c";if(log.length===5)a=new Float32Array(32);return v;};
            result.push(accumulate(6,210),log);
            c=new Proxy({},{get(o,k){log+="g"+k;return 1;},set(o,k,v){log+="s"+k;return true;}});
            result.push(accumulate(5,7),log);
            checkEval(result.join("|"), "375528024|0|393363|cccccccccccc|12|ccccccccccccccg0ccg1ccg2ccg3ccg4");
        

;__ce.end(undefined);
