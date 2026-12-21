/*---
description: lumen polymorphic_calls_keep_identity_receiver_and_exception_state
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let table = [
            function(x){return this.k+x}, function(x){return this.k+x+1},
            function(x){return this.k+x+2}, function(x){return this.k+x+3},
            function(x){return this.k+x+4}, function(x){return this.k+x+5},
            function(x){return this.k+x+6}, function(x){return this.k+x+7},
            function(x){if (x < 0) throw this; return this.k+x+8}
        ];
        function run(t, i, x) { return t[i](x); }
        function closure(b) { return function(x) { return this.k + x + b; }; }
        for (let j=0; j<300; ++j) {
            table.k = j;
            table[2] = closure(j);
            for (let i=0; i<table.length; ++i) {
                if (run(table, i, 11) !== j+11+(i===2 ? j : i)) throw Error("dispatch");
            }
            try { run(table,8,-1); throw Error("missing throw"); }
            catch(e) { if (e !== table) throw e; }
        }
        let n = 0;
        if (run(table,0,{valueOf(){++n;return 2}}) !== 301 || n !== 1) throw Error("coerce");
        checkEval("passed", "passed");
        

;__ce.end(undefined);
