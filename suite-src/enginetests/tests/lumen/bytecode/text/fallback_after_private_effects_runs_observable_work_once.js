/*---
description: lumen bytecode::text::tests::fallback_after_private_effects_runs_observable_work_once
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function query(row){
            var x=/(.)/g.exec(row.text);
            return x[1]+row.suffix;
        }
        checkEval(query({text:"xy",suffix:"!"}), "x!");
    

;__ce.end(undefined);
