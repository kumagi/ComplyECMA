/*---
description: lumen tests::jit_script_numeric_loops_preserve_order_and_completion
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var x=4294967297.25,i;for(i=0;i<4;i++){ x = (x << 1) | i; x += 0.5; }
;
var i=0; for(;i<=5;i++) i += 1;
;
var i=3; for(;i<2;i++) i += 1;
;

        var a=-3.75,b=35,c=-0,d=0,i;
        for(i=4;i>=1;--i) { a >>>= b; b = (b ^ a) & 31; c *= i; d += (a % i) / i; }
        if(!Object.is(c,-0) || i!==0) throw "sign";
        checkEval([a,b,c,d,i].join(), "0,29,0,1.0833333333333333,0");
    

        var a=-3.75,b=35,c=-0,d=0,i;
        for(i=4;i>=1;--i) { a >>>= b; b = (b ^ a) & 31; c *= i; d += (a % i) / i; }
        checkEval([a,b,c,d,i].join(), "0,29,0,1.0833333333333333,0");
    

;__ce.end(undefined);
