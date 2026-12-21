/*---
description: lumen bytecode::affine_loop::tests::rechecks_the_live_builtin_after_coercion_and_between_calls
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function mix(x) {
                for (var i = 0; i < 11; i++) x = (Math.imul(x, 3) + 1) >>> 0;
                return x;
            }
            var original = Math, mul = Math.imul, calls = 0, reads = 0;
            var out = [mix(9)];
            function custom(x,y) { calls++; return x-y; }
            out.push(mix({valueOf(){ Math.imul = custom; return 7; }}), calls);
            Math = {get imul(){ reads++; return mul; }};
            out.push(mix(9), reads);
            Math = new Proxy({imul:mul},{get(t,k){ reads++; return t[k]; }});
            out.push(mix(9), reads);
            Math = original;
            Math.imul = mul;
            out.push(mix(9));
            checkEval(out.join(","), "1682896,2,10,1682896,11,1682896,22,1682896");
        

;__ce.end(undefined);
