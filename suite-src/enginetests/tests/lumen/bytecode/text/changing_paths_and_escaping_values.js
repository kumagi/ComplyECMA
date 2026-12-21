/*---
description: lumen bytecode::text::tests::changing_paths_and_escaping_values
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function query(s, mode) {
                var m=/(.)/s.exec(s);
                if(mode) return m;
                return m[0];
            }
            query("a",false); checkEval(query("a",false), "a");
        

;__ce.end(undefined);
