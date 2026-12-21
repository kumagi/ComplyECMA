/*---
description: lumen tests::jit_borrowed_binding_fields_retry_before_observable_reads
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        var owner = {inner: {value: 4}}, calls = 0, out = [];
        function read() { return owner.inner.value; }
        function capture(box) {
            var root = box;
            return [function() { return root.inner.value; },
                    function(next) { root = next; }];
        }
        var pair = capture(owner);
        for (var i = 0; i < 2000; i++) { read(); pair[0](); }
        var original = owner, token = {};
        owner = {inner: {value: token}};
        out.push(read() === token, pair[0]());
        Object.defineProperty(original.inner, "value", {
            get: function() { calls++; pair[1](owner); return 9; }
        });
        out.push(pair[0](), pair[0]() === token);
        owner.inner = new Proxy({}, {get: function(t, k) {
            calls++; throw token;
        }});
        try { read(); } catch (e) { out.push(e === token); }
        owner = {inner: {value: 15n}};
        out.push(String(read()));
        owner = null;
        try { read(); } catch (e) { out.push(e.name); }
        out.push(calls);
        checkEval(out.join(":"), "true:4:9:true:true:15:TypeError:2");
    

;__ce.end(undefined);
