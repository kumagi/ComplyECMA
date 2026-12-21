/*---
description: lumen bytecode::text::tests::method_and_prototype_invalidation
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function query(s) {
                var fields=s.split(/,/);
                var out=[];
                out.push(fields[0].replace(/(a)/g,"!"));
                return out.join("|");
            }
            query("a,b"); checkEval(query("a,b"), "!");
        

;__ce.end(undefined);
