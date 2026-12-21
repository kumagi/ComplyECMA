/*---
description: lumen jit::x64::array_loop::nested::already_compiled_stages_still_fuse_and_recheck_methods
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function Block() { this.mask = 255; this.shift = 2; }
        Block.prototype.unpack = function(a,b,n) {
            for (var j=0; j<n; ++j) for (var i=0; i<n; ++i)
                b[j*n+i] = ((a[j*n+i] >> this.shift) & this.mask) + (a[j*n+i] & 3);
        };
        Block.prototype.mix = function(a,b,n) {
            for (var j=0; j<n; ++j) for (var i=0; i<n; ++i)
                a[j*n+i] = ((b[j*n+i] << this.shift) ^ a[j*n+i]) & this.mask;
        };
        Block.prototype.run = function(a,b,n) {
            this.unpack(a,b,n);
            this.mix(a,b,n);
        };
        var block=new Block(), a=new Array(9).fill(0), b=new Array(9).fill(0);
        for (var i=0; i<100; ++i) {
            block.unpack(a,b,3);
            block.mix(a,b,3);
        }
        function repeat(){ for (var i=0; i<400; ++i) block.run(a,b,3); }
        repeat();
;
a[1]=7; block.run(a,b,3); if(a[1]!==23 || b[1]!==4) throw 1
;
checkEval((0, eval)("\n        var calls=0, token={}, fresh=[];\n        block.run(a,fresh,3);\n        if (fresh.length!==9 || fresh[1]!==8 || a[1]!==55) throw 5;\n        var proto=Object.create(Array.prototype);\n        Object.defineProperty(proto,1,{set:function(v){++calls; throw token;}});\n        var guarded=Object.setPrototypeOf([],proto);\n        try { block.run(a,guarded,3); throw 6 } catch(e) { if(e!==token) throw e; }\n        if (calls!==1 || guarded.length!==1 || a[1]!==55) throw 7;\n        a[1]=23; calls=0;\n        Object.defineProperty(block,\"mix\",{get:function(){\n            ++calls;\n            if (b[1]!==8) throw 2;\n            throw token;\n        }});\n        try { block.run(a,b,3); throw 3 } catch(e) { if(e!==token) throw e; }\n        if (calls!==1 || a[1]!==23) throw 4;\n    "), "undefined");

;__ce.end(undefined);
