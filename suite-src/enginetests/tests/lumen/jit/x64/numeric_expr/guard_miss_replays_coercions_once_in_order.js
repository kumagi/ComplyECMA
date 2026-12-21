/*---
description: lumen jit::x64::numeric_expr::tests::guard_miss_replays_coercions_once_in_order
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var log="";
            function calc(x,y,z) {
                var dst=z;
                dst=((x+1) << y) ^ z;
                return dst;
            }
            for (var i=0;i<100;i++) calc(i,2,3);
            var obj={valueOf(){ log+="y"; return 2 }};
            var z={valueOf(){ log+="z"; throw "!" }};
            var a=calc("3",obj,1);
            try {calc(4,obj,z)} catch(e){ log+=e }
            try {calc(0,2,1n)} catch(e){ log+=e.name }
            checkEval([a,log,calc(2,1,false)].join(","), "125,yyz!TypeError,6");
        

;__ce.end(undefined);
