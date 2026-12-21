/*---
description: lumen jit::x64::scalar::views::tests::numeric_feedback_checks_live_view_kind_and_replays_only_failed_expression
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var source = new Int32Array(64), alias = new Uint8Array(source.buffer);
            function step(i, j, x) {
                source[i >> 1] = x;
                var r = alias[j] + source[i >> 1];
                if (r !== x) alias[j] = r;
                return source[i >> 1];
            }
            function check(x) { if (!x) throw Error("view guard"); }
            for (var i=0;i<400;++i) check(step(4,8,i) === (i & ~255) + (2*i & 255));
            source = new Float32Array(10);
            check(step(0,1,1.25) === 1.25);
            check(step(0,1,2**70) === 2**70);
            check(Number.isNaN(step(0,0,NaN)));
            check(step(40,0,1) === undefined);
            var seen = "";
            source = new Proxy({}, {
                get(o,k) { seen+="g"+k; return 3; },
                set(o,k,x) { seen+="s"+k; return true; }
            });
            check(step(4,0,7) === 3 && seen === "s2g2g2");
            var prior = source;
            var key = {valueOf(){seen+="k"; source = new Int32Array([9]); return 0;}};
            check(step(key,1,0)===9 && seen==="s2g2g2ks0kk");
            checkEval(true, "true");
        

;__ce.end(undefined);
