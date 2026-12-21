/*---
description: lumen jit::x64::scalar::calls::tests::scalar_calls_exit_on_replacement_coercion_and_exceptions
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var src=new Float64Array([-8, 5, -0, NaN]);
            function mag(x) { if (x<0) return 0-x; return x; }
            function scale(x) { return x*3+1; }
            function bits(x) { return (x>>2) ^ 1; }
            function apply(i,j) {
                var x=mag(src[i]), y=scale(src[j]);
                if (!(scale(x)>=mag(y))) return -1;
                var t=bits(x)+bits(y);
                return t;
            }
            function compare(a,b){if(mag(a)<mag(b))return 1; return 0;}
            function check(v){if(!v)throw Error('unary');}
            for(var i=0;i<5000;++i){
                check(apply(0,1)===8 && apply(1,0)===-1 && apply(0,3)===-1);
                check(compare(i,-i-1)===1);
            }
            var log="";
            var obj = {valueOf(){log+="v";return 2;}};
            check(compare(obj,3)===1 && log==="vv");
            mag=function(x){log+="m";if(x===9)throw 77;return x;};
            try {compare(7,9);}catch(e){check(e===77);}
            check(log==="vvmm");
            mag = new Proxy(scale,{apply(f,r,a){log+="p"; return a[0];}});
            check(compare(1,2)===1 && log==="vvmmpp");
            checkEval(true, "true");
        

;__ce.end(undefined);
