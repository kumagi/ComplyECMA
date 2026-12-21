/*---
description: lumen bytecode::inline_frames::tests::nested_calls_keep_large_bodies_in_the_direct_caller
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function leaf(x) { return x + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1; }
            function middle(x) { return leaf(x); }
            function outer(x) { return middle(x); }
            function drive() {
                for (let i=0; i<500; ++i) if (middle(i)!==i+28) throw 'direct';
                for (let i=0; i<500; ++i) if (outer(i)!==i+28) throw 'nested';
            }
            drive();
            checkEval('passed', "passed");
            

;__ce.end(undefined);
