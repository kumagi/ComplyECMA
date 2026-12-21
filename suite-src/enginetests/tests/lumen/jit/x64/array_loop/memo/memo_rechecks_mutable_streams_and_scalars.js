/*---
description: lumen jit::x64::array_loop::memo::memo_rechecks_mutable_streams_and_scalars
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function init(a,n) {
            for(var i=0;i<n;i++) a[i]=i+1;
        }
        function sample(a,b,k,n,t) {
            for(var i=0;i<n;i++) t+=a[i*k]*b[i];
            return t;
        }
        var a=new Array(131073), b=new Array(256);
        init(a,a.length);
        for(var i=0;i<256;i++) b[i]=1;
        if(a[131072]!==131073)throw 1;
        function check(k,n,t) {
            var expected=t;
            for(var i=0;i<n;i++) expected+=b[i]*(i*k+1);
            if(sample(a,b,k,n,t)!==expected)throw k;
        }
        for(var k=1;k<=5;k++) check(k,256,0);
;

        b[0]=2;
        for(var k=1;k<=4;k++) check(k,256,0);
        b[0]=1;
        for(var k=1;k<=5;k++) check(k,256,0);
;
checkEval((0, eval)("\n        // Same strides, new initial value and trip count.\n        for(var k=1;k<=5;k++) check(k,256,7);\n        for(var k=1;k<=5;k++) check(k,219,7);\n        b[31]=5;\n        for(var k=1;k<=5;k++) check(k,256,0);\n        for(var k=6;k<=10;k++) check(k,256,0);\n        for(var k=11;k<=15;k++) check(k,256,9);\n        for(var k=16;k<=20;k++) check(k,219,9);\n        var other=new Array(a.length);\n        init(other,other.length);\n        a=other;\n        check(21,219,9);\n        a[0]=3;\n        if(sample(a,b,22,219,9)!==9+219+22*219*218/2+4*(31*22+1)+2)throw 23;\n        var calls=0;\n        Object.defineProperty(a,46,{get(){calls++;throw 42}});\n        try { sample(a,b,23,219,9);throw 24 } catch(x) { if(x!==42||calls!==1)throw 25 }\n    "), "undefined");

;__ce.end(undefined);
