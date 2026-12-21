/*---
description: lumen jit::x64::numeric_expr::tests::borrowed_name_rechecks_binding_and_replays_key_conversion
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var view=new Uint8Array([3,5]), log="";
            function read(i) { return view[(i+1)>>1] }
            for (var i=0;i<80;i++) read(i&1);
            var a=read({valueOf(){log+="k";view=[7,11];return 1}});
            var b=read(1);
            Object.defineProperty(view,1,{get(){log+="g";return this[0]}});
            var c=read(1);
            view=new Proxy([1,13],{get(t,k){log+=k;return t[k]}});
            var d=read(1);
            view=null;
            try {read({valueOf(){log+="t";throw "!"}})} catch(e) {log+=e}
            checkEval([a,b,c,d,log].join(","), "5,11,7,13,kg1t!");
        

;__ce.end(undefined);
