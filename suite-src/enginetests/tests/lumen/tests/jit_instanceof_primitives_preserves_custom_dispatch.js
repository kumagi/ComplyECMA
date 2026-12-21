/*---
description: lumen tests::jit_instanceof_primitives_preserves_custom_dispatch
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function C() {}
            function check(x) { return x instanceof C; }
            function branch(x) { if (!(x instanceof C)) return 1; return 0; }
            var obj = new C(), values = [null, undefined, false, 1, "key", Symbol(), 1n];
            var count = 0;
            for (var i = 0; i < 500; ++i) {
                var x = values[i % values.length];
                if (check(obj) && !check(x)) count += branch(x);
            }
            Object.defineProperty(C, Symbol.hasInstance, { value: function(x) {
                return x === "key";
            }});
            checkEval([count, check("key"), branch("key"), check(obj)].join("/"), "500/true/0/false");
            

;__ce.end(undefined);
