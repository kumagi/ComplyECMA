/*---
description: lumen jit::x64::array_loop::indexed::cold_indexed_temporaries_warm_and_reenter_after_side_exit
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function filter(a, out, n, stride) {
            for (var i=0; i<n; ++i) {
                var k=i*stride, v=a[k]+a[k+1];
                if (v>50) v=50;
                out[i]=v/2;
            }
        }
        var a=[], out=[];
        for (var j=0; j<96; ++j) { a.push(j); out.push(-1); }
        filter(a, out, 32, 3);
        if (out[0]!==0.5 || out[8]!==24.5 || out[31]!==25 || out[32]!==-1) throw 1;
;

        // A fractional index exits after the first store. Resume at
        // the read, preserving earlier writes even with aliased input.
        var seen=0;
        Object.defineProperty(a, "2.5", {get:function(){
            ++seen;
            if(a[0]!==0.5) throw 2;
            return 9;
        }});
        a["3.5"]=5;
        filter(a, a, 12, 2.5);
        if(seen!==1 || a[1]!==7 || a[2]!==5.5 || a[10]!==25) throw 3;
;
checkEval((0, eval)("\n        var marker={}, conversions=0;\n        a=[]; for (var j=0; j<96; ++j) a.push(j);\n        a[6]={valueOf:function(){++conversions; throw marker}};\n        try { filter(a, out, 30, 2); throw 4 } catch(e) { if(e!==marker) throw e }\n        if(conversions!==1 || out[2]!==4.5 || out[3]!==9.5) throw 5;\n    "), "undefined");

;__ce.end(undefined);
