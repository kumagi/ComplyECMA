/*---
description: lumen jit::x64::getter::selected_field_observes_live_bindings_and_retries_before_side_effects
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        var mode = {on: 1};
        function Pair() { this.tag = 1; this.a = 2; this.b = 3; }
        Pair.prototype.read = function() {
            return this.tag == mode.on ? this.a : this.b;
        };
        function read(pair) { return pair.read(); }
        function warm(p) {
            var sum = 0;
            for (var i = 0; i < 1000; i++) sum += read(p);
            return sum;
        }
        var p = new Pair(), results = [warm(p)];
        mode = {on: 0};
        results.push(read(p));
        p.tag = -0;
        results.push(read(p));
        p.tag = "0";
        results.push(read(p));
        p.tag = mode.on = NaN;
        results.push(read(p));
        var calls = 0;
        p.tag = 1;
        Object.defineProperty(mode, "on", {get: function() { calls++; return 1; }});
        Object.defineProperty(p, "a", {get: function() { calls++; return 4; }});
        results.push(read(p), calls);
        Pair.prototype.read = function() { return 5; };
        results.push(read(p));
        checkEval(results.join("/"), "2000/3/2/2/3/4/2/5");
    

;__ce.end(undefined);
