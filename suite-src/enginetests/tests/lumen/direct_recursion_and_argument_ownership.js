/*---
description: lumen direct_recursion_and_argument_ownership
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function rec(n,o,missing) {
            if (missing !== undefined) throw 'extra';
            if (n === 0) return o;
            return rec(n-1,o);
        }
        function use(f,o) {
            const first=f(5,o);
            return first===o && f(3,o,undefined,{})===o;
        }
        let ok=0;
        for(let n=0;n<500;n++) if(use(rec,{n})) ok++;
        checkEval(ok, "500");
    

;__ce.end(undefined);
