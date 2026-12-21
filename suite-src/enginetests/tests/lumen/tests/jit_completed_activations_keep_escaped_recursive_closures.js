/*---
description: lumen tests::jit_completed_activations_keep_escaped_recursive_closures
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var saved, sibling;
            function make(n, escape) {
                var recur = function(k) {
                    return k ? recur(k - 1) + 1 : n;
                };
                var other = function() { return recur(2); };
                if (escape === 1) saved = recur;
                if (escape === 2) return other;
                if (escape === 3) sibling = function() {
                    return function() { return other() + 1; };
                }();
                return other();
            }
            var sum = 0;
            for (var i = 0; i < 1000; ++i) sum += make(i, 0);
            make(11, 1);
            var returned = make(31, 2);
            make(41, 3);
            for (var i = 0; i < 1000; ++i) make(i, 0);
            checkEval([sum, saved(4), returned(), sibling()].join("/"), "501500/15/33/44");
            

;__ce.end(undefined);
