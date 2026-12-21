/*---
description: lumen tests::native_calls_preserve_receivers_search_positions_and_proxy_errors
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function check(s, needle, pos) {
            const f = s.indexOf(needle, pos), r = s.lastIndexOf(needle, pos);
            const boxed = Object(needle);
            if (f !== s.indexOf(boxed, pos) || r !== s.lastIndexOf(boxed, pos)) throw "position";
        }
        function take(a) { return a.reverse(); }
        function classify(x) { return Array.isArray(x); }
        function probe(needle, pos) { return "aaba".lastIndexOf(needle, pos); }
        for (let i=0; i<80; ++i) {
            for (const n of ["", "a", "ab", "ba", "b", "x", "é", "\ud800"]) {
                for (const p of [NaN, undefined, Infinity, -Infinity, -1, -0, 1.4, 2, 4, 5]) {
                    check("aaba", n, p);
                }
            }
            check("a🌙b", "b", 2);
            const a = [i, i+1];
            if (take(a) !== a || take([i, i+1])[0] !== i+1) throw "receiver";
            if (!classify(a) || classify({}) || classify(null) || !classify(new Proxy(a, {}))) throw "array";
        }
        let order = "";
        if (probe({ toString(){ order += "a"; return "a"; } },
                  { valueOf(){ order += "b"; return 2; } }) !== 1 || order !== "ab") throw "coercion";
        const pair = Proxy.revocable([], {});
        pair.revoke();
        let caught = false;
        try { classify(pair.proxy); } catch(e) { caught = e instanceof TypeError; }
        if (!caught) throw "revoked";
        checkEval("ok", "ok");
    

;__ce.end(undefined);
