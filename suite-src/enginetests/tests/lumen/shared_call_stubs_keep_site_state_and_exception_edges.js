/*---
description: lumen shared_call_stubs_keep_site_state_and_exception_edges
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function inc(x) { return x + 1; }
        function double(x) { return 2 * x; }
        function fail(x) { throw x; }
        function invoke(f, g, a, b, x) {
            let v;
            try { v = f(x); } catch (e) { v = e + 100; }
            try { v += g(x); } catch (e) { v += e + 200; }
            const out = [];
            out.push(v);
            out.push(a.m(x));
            out.push(b.m(x));
            out.push(Math.sqrt(x));
            return out.join(',');
        }
        const o = { bias: 4, m(x) { return this.bias + x; } };
        const p = { m: Math.sqrt };
        for (let i = 0; i < 400; ++i) {
            const f = [inc, double, fail, Math.sqrt][i % 4];
            const g = [double, fail, Math.sqrt, inc][i % 4];
            const expected = [28, 227, 112, 13][i % 4];
            if (invoke(f, g, o, p, 9) !== expected + ',13,3,3') throw i;
            if (invoke(g, f, p, o, 9) !== [28, 127, 212, 13][i % 4] + ',3,13,3') throw i;
        }
        checkEval('passed', "passed");
    

;__ce.end(undefined);
