/*---
description: lumen tests::jit_math_floor_and_random_guard_inputs_and_callee_identity
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function round(x) { return Math.floor(x); }
        function sample() { return Math.random(); }
        function plain(f) { return f(); }
        function unary(f,x) { return f(x); }
        var saved = Math.random, count = 0, first, varied = false;
        for (var i = 0; i < 2000; i++) {
            var r = i % 2 ? sample() : plain(saved);
            if (!(r >= 0 && r < 1)) throw "random";
            if (i === 0) first = r; else if (r !== first) varied = true;
            if (round(i - 0.25) !== i - 1 || unary(Math.floor, -i - 0.1) !== -i - 1) throw "round";
        }
        if (!varied) throw "constant random";
        if (!Object.is(round(-0), -0) || !Number.isNaN(round(NaN)) || round(Infinity) !== Infinity) throw "edge";
        if (round({valueOf(){ count++; return -1.5; }}) !== -2 || count !== 1) throw "coercion";
        try { round(Symbol()); throw "missing"; } catch (e) { if (!(e instanceof TypeError)) throw e; }
        Math.random = function() { count++; return 7; };
        Math.floor = function(x) { count++; return x + 1; };
        if (sample() !== 7 || round(4) !== 5 || count !== 3) throw "replacement";
        if (unary(Math.sqrt, 64) !== 8) throw "polymorphic";
        checkEval("ok", "ok");
    

;__ce.end(undefined);
