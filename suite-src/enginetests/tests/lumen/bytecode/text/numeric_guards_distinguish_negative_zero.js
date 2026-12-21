/*---
description: lumen bytecode::text::tests::numeric_guards_distinguish_negative_zero
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function query(n) { var m=/x/.exec("x"); return n; }
            query(0); checkEval(query(0), "0");
        

;__ce.end(undefined);
