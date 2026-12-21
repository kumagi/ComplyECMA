/*---
description: lumen tests::jit_computed_method_keeps_receiver_and_retries_before_arguments
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        var hits = "", calls = 0;
        function call(a, k) { return a[k](++calls); }
        function f(v) { return this.x + v; }
        var a = [f, f];
        a.x = 7;
        var sum = 0;
        for (var j = 0; j < 1000; j++) sum += call(a, j & 1);
        Object.setPrototypeOf(a, {0: f});
        delete a[0];
        var inherited = call(a, -0);
        Object.defineProperty(a, 1, {get: function() { hits += 'g'; this.x++; return f }});
        var accessor = call(a, 1);
        var key = {toString: function() { hits += 'k'; return '1' }};
        var keyed = call(a, key);
        var proxy = new Proxy(a, {get: function(t,k,r) { hits += k; return Reflect.get(t,k,r) }});
        var trapped = call(proxy, 0);
        Object.defineProperty(a, 2, {get: function() { throw 37 }});
        try { call(a, 2) } catch (e) { hits += e }
        a[3] = 1;
        try { call(a, 3) } catch (e) { hits += e.name }
        var tmp = call([function() { return this.length }], 0);
        checkEval([sum, inherited, accessor, keyed, trapped, hits, calls, tmp].join('/'), "507500/1008/1010/1012/1013/gkg0x37TypeError/1006/1");
    

;__ce.end(undefined);
