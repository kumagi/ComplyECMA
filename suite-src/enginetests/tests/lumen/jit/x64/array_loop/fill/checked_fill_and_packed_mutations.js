/*---
description: lumen jit::x64::array_loop::fill::checked_fill_and_packed_mutations
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function fill(o,n,m){
            for(var j=0;j<n;j++) o.x[j]=m.abs(j-4);
        }
        function sum(o,n){
            var t=0;
            for(var j=0;j<n;j++) t+=o.x[j];
            return t;
        }
        var o={x:new Array(128)};
;
fill(o,128,Math);
;
checkEval((0, eval)("\n        if(sum(o,128)!==7636 || Object.keys(o.x).length!==128)throw 1;\n        o.x[0]=0;\n        if(sum(o,128)!==7632)throw 2;\n        var count=0;\n        o.x=new Array(128);\n        fill(o,128,{abs(x){count++;return x}});\n        if(count!==128 || o.x[0]!==-4)throw 3;\n        var x=new Array(128);\n        count=0;\n        fill({get x(){count++;return x}},128,Math);\n        if(count!==128)throw 4;\n        o.x=new Array(128);\n        Object.defineProperty(o.x,\"30\",{set(){throw 42}});\n        try{fill(o,128,Math);throw 5}catch(x){if(x!==42 || o.x[29]!==25 || 31 in o.x)throw 6}\n        o.x=new Array(128);\n        var proto=Object.create(Array.prototype);\n        Object.defineProperty(proto,\"31\",{set(){count++}});\n        Object.setPrototypeOf(o.x,proto);\n        fill(o,128,Math);\n        if(count!==129 || Object.hasOwn(o.x,31))throw 7;\n    "), "undefined");

;__ce.end(undefined);
